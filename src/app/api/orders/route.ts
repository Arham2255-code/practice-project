import { randomBytes } from "node:crypto";
import { z } from "zod";
import { json, parseBody, email } from "@/lib/api";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { products } from "@/data/products";
import { calcTotals, type CartItem } from "@/lib/cart";

const schema = z.object({
  shipping: z.object({
    firstName: z.string().trim().min(1).max(80), lastName: z.string().trim().min(1).max(80), email,
    phone: z.string().trim().max(40).optional().default(""),
    address: z.string().trim().min(1).max(200), city: z.string().trim().min(1).max(100),
    state: z.string().trim().min(1).max(60), zip: z.string().trim().min(3).max(12),
  }),
  items: z.array(z.object({ sku: z.string(), size: z.string(), qty: z.number().int().min(1).max(99) })).min(1).max(50),
  couponCode: z.string().trim().max(60).optional(),
});

const cents = (n: number) => Math.round(n * 100);

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return json({ error: "Please sign in to place an order." }, 401);

  const p = await parseBody(req, schema);
  if (p.error) return p.error;
  const { shipping, items, couponCode } = p.data;

  // Prices always come from the server's own product list, never from the browser.
  const lines: CartItem[] = [];
  for (const i of items) {
    const product = products.find((x) => x.sku === i.sku);
    const option = product?.options.find((o) => o.size === i.size);
    if (!product || !option) return json({ error: `Unknown product: ${i.sku} ${i.size}` }, 400);
    lines.push({ sku: product.sku, name: product.name, size: option.size, price: option.price, qty: i.qty, image: product.image });
  }

  let coupon = null;
  if (couponCode) {
    coupon = await db.coupon.findUnique({ where: { code: couponCode.toUpperCase() } });
    if (!coupon || coupon.usedAt || (coupon.userId && coupon.userId !== user.id)) return json({ error: "Invalid or already used coupon code." }, 400);
  }

  const totals = calcTotals(lines, coupon?.percent ?? 0);
  const number = `YPB-${randomBytes(4).toString("hex").slice(0, 6).toUpperCase()}`;

  // Payment is not connected yet, so the order is saved as "unpaid" for the team to follow up.
  await db.$transaction(async (tx) => {
    await tx.order.create({
      data: {
        number, userId: user.id, ...shipping,
        subtotalCents: cents(totals.subtotal), discountCents: cents(totals.discount), shippingCents: cents(totals.shipping), totalCents: cents(totals.total),
        couponCode: coupon?.code ?? null,
        items: { create: lines.map((l) => ({ sku: l.sku, name: l.name, size: l.size, unitPriceCents: cents(l.price), qty: l.qty })) },
      },
    });
    if (coupon) await tx.coupon.update({ where: { id: coupon.id }, data: { usedAt: new Date() } });
  });

  return json({ orderNumber: number, totals }, 201);
}

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return json({ error: "Please sign in." }, 401);
  const orders = await db.order.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" }, include: { items: true } });
  return json({ orders });
}

import { z } from "zod";
import { json, parseBody } from "@/lib/api";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { products } from "@/data/products";

const schema = z.object({ sku: z.string().trim().min(1).max(30) });

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return json({ error: "Please sign in." }, 401);
  const p = await parseBody(req, schema);
  if (p.error) return p.error;
  const product = products.find((x) => x.sku.toUpperCase() === p.data.sku.toUpperCase());
  if (!product) return json({ error: "We could not find a product with that SKU." }, 404);
  await db.stockWatch.upsert({ where: { userId_sku: { userId: user.id, sku: product.sku } }, update: {}, create: { userId: user.id, sku: product.sku } });
  return json({ ok: true, sku: product.sku }, 201);
}

export async function DELETE(req: Request) {
  const user = await getCurrentUser();
  if (!user) return json({ error: "Please sign in." }, 401);
  const p = await parseBody(req, schema);
  if (p.error) return p.error;
  await db.stockWatch.deleteMany({ where: { userId: user.id, sku: p.data.sku } });
  return json({ ok: true });
}

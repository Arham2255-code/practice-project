import { z } from "zod";
import { json, parseBody } from "@/lib/api";
import { isAdmin } from "@/lib/admin";
import { db } from "@/lib/db";

const schema = z.object({
  status: z.enum(["processing", "shipped", "delivered", "cancelled"]),
  paymentStatus: z.enum(["unpaid", "paid", "refunded"]),
  tracking: z.string().trim().max(100).optional().default(""),
});

export async function PATCH(req: Request, { params }: { params: { number: string } }) {
  if (!(await isAdmin())) return json({ error: "Not allowed." }, 403);
  const p = await parseBody(req, schema);
  if (p.error) return p.error;

  const order = await db.order.findUnique({ where: { number: params.number } });
  if (!order) return json({ error: "Order not found." }, 404);

  await db.order.update({
    where: { number: params.number },
    data: {
      status: p.data.status, paymentStatus: p.data.paymentStatus, tracking: p.data.tracking || null,
      deliveredAt: p.data.status === "delivered" ? order.deliveredAt ?? new Date() : null,
    },
  });
  return json({ ok: true });
}

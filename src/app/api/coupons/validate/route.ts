import { z } from "zod";
import { json, parseBody } from "@/lib/api";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";

export async function POST(req: Request) {
  const p = await parseBody(req, z.object({ code: z.string().trim().min(1).max(60) }));
  if (p.error) return p.error;

  const user = await getCurrentUser();
  const coupon = await db.coupon.findUnique({ where: { code: p.data.code.toUpperCase() } });
  if (!coupon || coupon.usedAt) return json({ error: "Invalid or already used coupon code." }, 404);
  if (coupon.userId && coupon.userId !== user?.id) return json({ error: user ? "This coupon belongs to another account." : "Please sign in to use this coupon." }, 403);
  return json({ percent: coupon.percent, code: coupon.code });
}

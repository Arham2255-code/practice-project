import { randomBytes } from "node:crypto";
import { z } from "zod";
import { json, parseBody, email } from "@/lib/api";
import { createSession, hashPassword } from "@/lib/auth";
import { db } from "@/lib/db";

const schema = z.object({
  name: z.string().trim().min(1).max(120),
  email,
  password: z.string().min(8, "must be at least 8 characters").max(200),
  company: z.string().trim().min(1).max(200),
  institutionType: z.string().trim().min(1).max(100),
  license: z.string().trim().max(100).optional().default(""),
  application: z.string().trim().min(1).max(500),
});

export async function POST(req: Request) {
  const p = await parseBody(req, schema);
  if (p.error) return p.error;
  const d = p.data;

  if (await db.user.findUnique({ where: { email: d.email } })) return json({ error: "An account with this email already exists." }, 409);

  const user = await db.user.create({
    data: { email: d.email, passwordHash: await hashPassword(d.password), name: d.name, company: d.company, institutionType: d.institutionType, license: d.license, application: d.application },
  });

  // Every new account gets one personal 10% welcome coupon.
  const couponCode = `WELCOME-${randomBytes(4).toString("hex").slice(0, 5).toUpperCase()}`;
  await db.coupon.create({ data: { code: couponCode, percent: 10, userId: user.id } });

  await createSession(user.id);
  return json({ user: { name: user.name, email: user.email }, couponCode }, 201);
}

import { createHash } from "node:crypto";
import { z } from "zod";
import { json, parseBody } from "@/lib/api";
import { hashPassword } from "@/lib/auth";
import { db } from "@/lib/db";

const schema = z.object({ token: z.string().min(20).max(200), password: z.string().min(8, "must be at least 8 characters").max(200) });

export async function POST(req: Request) {
  const p = await parseBody(req, schema);
  if (p.error) return p.error;

  const row = await db.passwordReset.findUnique({ where: { tokenHash: createHash("sha256").update(p.data.token).digest("hex") } });
  if (!row || row.usedAt || row.expiresAt < new Date()) return json({ error: "This reset link is invalid or has expired." }, 400);

  await db.$transaction([
    db.user.update({ where: { id: row.userId }, data: { passwordHash: await hashPassword(p.data.password) } }),
    db.passwordReset.update({ where: { id: row.id }, data: { usedAt: new Date() } }),
  ]);
  return json({ ok: true });
}

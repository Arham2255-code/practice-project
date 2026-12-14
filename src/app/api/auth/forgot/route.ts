import { createHash, randomBytes } from "node:crypto";
import { z } from "zod";
import { json, parseBody, email } from "@/lib/api";
import { db } from "@/lib/db";
import { sendMail } from "@/lib/mail";

export async function POST(req: Request) {
  const p = await parseBody(req, z.object({ email }));
  if (p.error) return p.error;

  const user = await db.user.findUnique({ where: { email: p.data.email } });
  if (user) {
    const token = randomBytes(32).toString("hex");
    await db.passwordReset.create({ data: { userId: user.id, tokenHash: createHash("sha256").update(token).digest("hex"), expiresAt: new Date(Date.now() + 60 * 60 * 1000) } });
    const base = process.env.SITE_URL ?? "http://localhost:3000";
    await sendMail({ to: user.email, subject: "Reset your AminomaxPro password", text: `Hi ${user.name},\n\nUse this link to choose a new password (valid for 1 hour):\n${base}/reset-password?token=${token}\n\nIf you did not ask for this, you can ignore this email.` });
  }
  // Same answer whether or not the account exists.
  return json({ ok: true });
}

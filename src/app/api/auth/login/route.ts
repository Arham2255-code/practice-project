import { z } from "zod";
import { json, parseBody, email } from "@/lib/api";
import { createSession, verifyPassword } from "@/lib/auth";
import { db } from "@/lib/db";

const schema = z.object({ email, password: z.string().min(1).max(200) });

export async function POST(req: Request) {
  const p = await parseBody(req, schema);
  if (p.error) return p.error;

  const user = await db.user.findUnique({ where: { email: p.data.email } });
  // Same message for "no such user" and "wrong password" so nobody can probe which emails exist.
  if (!user || !(await verifyPassword(p.data.password, user.passwordHash))) return json({ error: "Invalid email or password." }, 401);

  await createSession(user.id);
  return json({ user: { name: user.name, email: user.email } });
}

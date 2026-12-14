import { z } from "zod";
import { json, parseBody } from "@/lib/api";
import { getCurrentUser, hashPassword, verifyPassword } from "@/lib/auth";
import { db } from "@/lib/db";

const schema = z.object({ current: z.string().min(1).max(200), next: z.string().min(8, "must be at least 8 characters").max(200) });

export async function POST(req: Request) {
  const current = await getCurrentUser();
  if (!current) return json({ error: "Please sign in." }, 401);
  const p = await parseBody(req, schema);
  if (p.error) return p.error;

  const user = await db.user.findUnique({ where: { id: current.id } });
  if (!user || !(await verifyPassword(p.data.current, user.passwordHash))) return json({ error: "Your current password is not correct." }, 400);

  await db.user.update({ where: { id: user.id }, data: { passwordHash: await hashPassword(p.data.next) } });
  return json({ ok: true });
}

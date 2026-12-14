import { z } from "zod";
import { json, parseBody, email } from "@/lib/api";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";

const schema = z.object({
  firstName: z.string().trim().min(1).max(80),
  lastName: z.string().trim().max(80).optional().default(""),
  email,
  phone: z.string().trim().max(40).optional().default(""),
  company: z.string().trim().max(200).optional().default(""),
  license: z.string().trim().max(100).optional().default(""),
});

export async function PUT(req: Request) {
  const user = await getCurrentUser();
  if (!user) return json({ error: "Please sign in." }, 401);
  const p = await parseBody(req, schema);
  if (p.error) return p.error;
  const d = p.data;

  const taken = await db.user.findUnique({ where: { email: d.email } });
  if (taken && taken.id !== user.id) return json({ error: "That email is already used by another account." }, 409);

  await db.user.update({ where: { id: user.id }, data: { name: `${d.firstName} ${d.lastName}`.trim(), email: d.email, phone: d.phone, company: d.company, license: d.license } });
  return json({ ok: true });
}

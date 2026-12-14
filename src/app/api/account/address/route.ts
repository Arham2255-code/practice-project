import { z } from "zod";
import { json, parseBody } from "@/lib/api";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";

const schema = z.object({
  street: z.string().trim().min(1).max(200),
  city: z.string().trim().min(1).max(100),
  state: z.string().trim().min(1).max(60),
  zip: z.string().trim().min(3).max(12),
  country: z.string().trim().min(1).max(60).default("United States"),
});

export async function PUT(req: Request) {
  const user = await getCurrentUser();
  if (!user) return json({ error: "Please sign in." }, 401);
  const p = await parseBody(req, schema);
  if (p.error) return p.error;
  await db.address.upsert({ where: { userId: user.id }, update: p.data, create: { ...p.data, userId: user.id } });
  return json({ ok: true });
}

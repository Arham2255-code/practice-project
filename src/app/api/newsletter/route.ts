import { z } from "zod";
import { json, parseBody, email } from "@/lib/api";
import { db } from "@/lib/db";

export async function POST(req: Request) {
  const p = await parseBody(req, z.object({ email }));
  if (p.error) return p.error;
  // Subscribing twice is fine: it just keeps one row.
  await db.subscriber.upsert({ where: { email: p.data.email }, update: {}, create: { email: p.data.email } });
  return json({ ok: true }, 201);
}

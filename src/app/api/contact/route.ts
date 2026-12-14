import { z } from "zod";
import { json, parseBody, email } from "@/lib/api";
import { db } from "@/lib/db";

const schema = z.object({
  name: z.string().trim().min(1).max(120),
  email,
  institution: z.string().trim().max(200).optional().default(""),
  subject: z.string().trim().min(1).max(100),
  message: z.string().trim().min(1).max(500),
});

export async function POST(req: Request) {
  const p = await parseBody(req, schema);
  if (p.error) return p.error;
  await db.contactMessage.create({ data: p.data });
  return json({ ok: true }, 201);
}

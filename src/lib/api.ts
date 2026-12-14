import { NextResponse } from "next/server";
import { z, type ZodTypeAny } from "zod";

export const json = (data: unknown, status = 200) => NextResponse.json(data, { status });

/** Reads and validates a JSON body. On bad input it returns a ready-made 400 response. */
export async function parseBody<S extends ZodTypeAny>(req: Request, schema: S): Promise<{ data: z.infer<S>; error?: undefined } | { data?: undefined; error: NextResponse }> {
  let raw: unknown;
  try { raw = await req.json(); } catch { return { error: json({ error: "Invalid request." }, 400) }; }
  const result = schema.safeParse(raw);
  if (!result.success) {
    const issue = result.error.issues[0];
    return { error: json({ error: `${issue.path.join(".") || "form"}: ${issue.message}` }, 400) };
  }
  return { data: result.data };
}

export const email = z.string().trim().toLowerCase().email("must be a valid email");

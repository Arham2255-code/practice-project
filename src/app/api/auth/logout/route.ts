import { json } from "@/lib/api";
import { destroySession } from "@/lib/auth";

export async function POST() {
  destroySession();
  return json({ ok: true });
}

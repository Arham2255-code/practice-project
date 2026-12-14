import { notFound, redirect } from "next/navigation";
import { getCurrentUser } from "./auth";
import { db } from "./db";

/** True when the logged-in user has role "admin". Set the role in `npx prisma studio` (table User). */
export async function isAdmin() {
  const u = await getCurrentUser();
  if (!u) return false;
  const row = await db.user.findUnique({ where: { id: u.id }, select: { role: true } });
  return row?.role === "admin";
}

/** For admin pages: sends visitors to login, and shows 404 to non-admins. */
export async function requireAdmin() {
  const u = await getCurrentUser();
  if (!u) redirect("/login");
  if (!(await isAdmin())) notFound();
  return u;
}

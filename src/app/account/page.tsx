import { redirect } from "next/navigation";
import { Dashboard } from "@/components/account/Dashboard";
import { getCurrentUser } from "@/lib/auth";
import { getOrders } from "@/lib/account-data";
import { db } from "@/lib/db";

export const metadata = { title: "My Account – AminomaxPro" };
export const dynamic = "force-dynamic";

export default async function AccountPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  const [orders, coupons] = await Promise.all([getOrders(user.id), db.coupon.findMany({ where: { userId: user.id, usedAt: null } })]);
  return <Dashboard name={user.name} email={user.email} orders={orders} coupons={coupons.map((c) => c.code)} />;
}

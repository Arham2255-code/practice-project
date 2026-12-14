import Link from "next/link";
import { redirect } from "next/navigation";
import { AccountPanel } from "@/components/account/AccountPanel";
import { OrderList } from "@/components/account/OrderList";
import { getCurrentUser } from "@/lib/auth";
import { getOrders } from "@/lib/account-data";

export const metadata = { title: "My Orders – AminomaxPro" };
export const dynamic = "force-dynamic";

export default async function OrdersPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  const orders = await getOrders(user.id);
  return (
    <AccountPanel title="My Orders" subtitle={`${orders.length} orders total`}>
      {orders.length === 0 ? <p className="py-8 text-center text-sm text-mute">You have not placed any orders yet. <Link href="/shop" className="font-semibold text-brand">Browse the shop</Link></p> : <OrderList orders={orders} />}
    </AccountPanel>
  );
}

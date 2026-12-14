import { notFound, redirect } from "next/navigation";
import { OrderDetail } from "@/components/account/OrderDetail";
import { getCurrentUser } from "@/lib/auth";
import { getOrder } from "@/lib/account-data";

export const dynamic = "force-dynamic";

export default async function OrderPage({ params }: { params: { id: string } }) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  const order = await getOrder(user.id, params.id);
  if (!order) notFound();
  return <OrderDetail order={order} />;
}

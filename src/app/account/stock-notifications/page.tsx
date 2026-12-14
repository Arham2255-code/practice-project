import { redirect } from "next/navigation";
import { StockWatch } from "@/components/account/StockWatch";
import { products } from "@/data/products";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";

export const metadata = { title: "Stock Notifications – AminomaxPro" };
export const dynamic = "force-dynamic";

export default async function StockNotificationsPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  const rows = await db.stockWatch.findMany({ where: { userId: user.id }, orderBy: { createdAt: "asc" } });
  const initial = rows.flatMap((r) => {
    const p = products.find((x) => x.sku === r.sku);
    return p ? [{ id: r.id, name: p.name, sku: p.sku, size: p.options[0].size, backInStock: p.inStock === true }] : [];
  });
  return <StockWatch initial={initial} />;
}

import { OrderRow } from "@/components/admin/OrderRow";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminOrdersPage() {
  const orders = await db.order.findMany({ orderBy: { createdAt: "desc" }, include: { items: true, user: { select: { name: true, email: true, company: true } } } });
  if (orders.length === 0) return <p className="text-sm text-mute">No orders yet.</p>;
  return (
    <ul className="space-y-4">
      {orders.map((o) => (
        <li key={o.id} className="rounded-2xl border border-gray-200 bg-white p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-mono text-sm font-bold">{o.number}</p>
              <p className="text-xs text-gray-400">{o.createdAt.toLocaleString("en-US", { timeZone: "UTC" })} UTC · {o.user.name} ({o.user.email}){o.user.company ? ` · ${o.user.company}` : ""}</p>
            </div>
            <p className="font-display text-lg font-bold">${(o.totalCents / 100).toFixed(2)}</p>
          </div>
          <p className="mt-2 text-xs text-gray-500">{o.items.map((i) => `${i.name} (${i.size}) × ${i.qty}`).join(", ")}</p>
          <p className="mt-1 text-xs text-gray-400">Ship to: {o.firstName} {o.lastName}, {o.address}, {o.city}, {o.state} {o.zip} · {o.email}{o.phone ? ` · ${o.phone}` : ""}{o.couponCode ? ` · coupon ${o.couponCode}` : ""}</p>
          <div className="mt-3"><OrderRow number={o.number} status={o.status} paymentStatus={o.paymentStatus} tracking={o.tracking ?? ""} /></div>
        </li>
      ))}
    </ul>
  );
}

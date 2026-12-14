import { CircleCheck, CircleDollarSign, Download, FlaskConical, Gift, RefreshCw, ShoppingBag, Ticket, Truck } from "lucide-react";
import Link from "next/link";
import { fmtDate, type Order } from "@/lib/account";
import { money } from "@/lib/cart";
import { StatusBadge } from "./StatusBadge";

const card = "rounded-2xl border border-gray-200 bg-white";

type Props = { name: string; email: string; orders: Order[]; coupons: string[] };

export function Dashboard({ name, email, orders, coupons }: Props) {
  const active = orders.filter((o) => o.status === "processing" || o.status === "shipped").length;
  const spent = orders.filter((o) => o.status !== "cancelled").reduce((s, o) => s + o.total, 0);
  const stats = [
    { icon: ShoppingBag, tone: "bg-ice text-brand", value: String(orders.length), label: "Total Orders" },
    { icon: Truck, tone: "bg-amber-50 text-amber-500", value: String(active), label: "Active Orders" },
    { icon: CircleDollarSign, tone: "bg-green-50 text-green-600", value: money(spent), label: "Total Spent" },
    { icon: Ticket, tone: "bg-ice text-brand", value: String(coupons.length), label: "Unused Coupons" },
  ];

  return (
    <>
      <section className={`${card} p-6 sm:p-8`}>
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[13px] text-gray-400">Welcome back,</p>
            <h1 className="text-2xl font-bold">{name}</h1>
            <p className="text-[11px] text-gray-400">{email}</p>
          </div>
          <span className="grid h-14 w-14 place-items-center rounded-full bg-ice font-display text-xl font-bold text-ink">{name[0]?.toUpperCase()}</span>
        </div>
        {coupons.length > 0 && (
          <Link href="/cart" className="mt-4 flex items-center gap-3 rounded-xl border border-line bg-ice px-4 py-3 text-sm">
            <Gift className="h-4 w-4 text-brand" /><span className="flex-1">You have an unused welcome coupon: <b className="font-mono">{coupons[0]}</b></span><b className="text-xs text-brand">Use it →</b>
          </Link>
        )}
      </section>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(({ icon: Icon, tone, value, label }) => (
          <div key={label} className={`${card} p-5`}>
            <span className={`grid h-9 w-9 place-items-center rounded-lg ${tone}`}><Icon className="h-4 w-4" /></span>
            <p className="mt-4 font-display text-[22px] font-bold">{value}</p>
            <p className="text-xs text-gray-400">{label}</p>
          </div>
        ))}
      </div>

      <section className={`${card} p-6 sm:p-8`}>
        <div className="mb-4 flex items-center justify-between"><h2 className="text-base font-bold">Recent Orders</h2><Link href="/account/orders" className="text-xs font-semibold text-brand">View all →</Link></div>
        {orders.length === 0 ? (
          <p className="py-6 text-center text-sm text-mute">No orders yet. <Link href="/shop" className="font-semibold text-brand">Browse the shop</Link></p>
        ) : (
          <ul>
            {orders.slice(0, 3).map((o) => (
              <li key={o.id}>
                <Link href={`/account/orders/${o.id}`} className="flex items-center gap-4 border-b border-gray-100 py-3.5 last:border-0">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-ice text-brand">{o.status === "delivered" ? <CircleCheck className="h-[18px] w-[18px]" /> : o.status === "shipped" ? <Truck className="h-[18px] w-[18px]" /> : <RefreshCw className="h-[18px] w-[18px]" />}</span>
                  <div className="flex-1"><p className="font-mono text-sm font-bold">{o.id}</p><p className="text-[11px] text-gray-400">{fmtDate(o.date, "short")} • {o.itemCount} items</p></div>
                  <StatusBadge status={o.status} />
                  <span className="w-20 text-right font-display text-sm font-bold">{money(o.total)}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <div className="grid gap-4 sm:grid-cols-2">
        <Link href="/shop" className={`${card} flex items-center gap-4 p-4`}><span className="grid h-10 w-10 place-items-center rounded-xl bg-ice text-brand"><FlaskConical className="h-[18px] w-[18px]" /></span><span><b className="block text-sm">Browse Shop</b><span className="text-[11px] text-gray-400">60+ peptides</span></span></Link>
        <Link href="/account/downloads" className={`${card} flex items-center gap-4 p-4`}><span className="grid h-10 w-10 place-items-center rounded-xl bg-green-50 text-green-600"><Download className="h-[18px] w-[18px]" /></span><span><b className="block text-sm">Downloads</b><span className="text-[11px] text-gray-400">COA documents</span></span></Link>
      </div>
    </>
  );
}

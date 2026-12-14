"use client";
import { ChevronDown, CircleCheck, Eye, FlaskConical, RefreshCw, Truck, FileText, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { money } from "@/lib/cart";
import { fmtDate, type Order, type OrderStatus } from "@/lib/account";
import { CoaStrip } from "./CoaStrip";
import { StatusBadge } from "./StatusBadge";

const filters: ("all" | OrderStatus)[] = ["all", "processing", "shipped", "delivered", "cancelled"];
const statusIcon = { delivered: CircleCheck, shipped: Truck, processing: RefreshCw, cancelled: RefreshCw } as const;

export function OrderList({ orders }: { orders: Order[] }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("all");
  const shown = filter === "all" ? orders : orders.filter((o) => o.status === filter);

  return (
    <>
      <div className="mb-5 flex flex-wrap gap-2" role="tablist" aria-label="Filter orders">
        {filters.map((f) => (
          <button key={f} role="tab" aria-selected={filter === f} onClick={() => setFilter(f)}
            className={cn("rounded-full px-3.5 py-1.5 text-xs font-medium", filter === f ? "bg-brand-dark text-white" : "bg-gray-100 text-gray-600")}>
            {f === "all" ? `All (${orders.length})` : f}
          </button>
        ))}
      </div>

      {shown.length === 0 && <p className="rounded-xl border border-dashed border-line p-8 text-center text-sm text-mute">No orders with this status.</p>}

      <ul className="space-y-3">
        {shown.map((o) => {
          const Icon = statusIcon[o.status];
          return (
            <li key={o.id}>
              <details className="group overflow-hidden rounded-2xl border border-gray-200 bg-white">
                <summary className="flex cursor-pointer list-none flex-wrap items-center gap-4 p-4 [&::-webkit-details-marker]:hidden">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-ice text-brand"><Icon className="h-[18px] w-[18px]" /></span>
                  <div className="min-w-[160px] flex-1">
                    <p className="flex flex-wrap items-center gap-2"><span className="font-mono text-sm font-bold">{o.id}</span><StatusBadge status={o.status} /></p>
                    <p className="mt-0.5 text-xs text-gray-400">{fmtDate(o.date)} • {o.itemCount} items</p>
                  </div>
                  <span className="font-display text-base font-bold">{money(o.total)}</span>
                  <Link href={`/account/orders/${o.id}`} className="inline-flex h-8 items-center gap-1.5 rounded-full border border-gray-200 px-3.5 text-xs font-medium text-gray-600"><Eye className="h-3 w-3" />Details</Link>
                  <ChevronDown className="h-4 w-4 text-gray-400 transition-transform group-open:rotate-180" aria-hidden />
                </summary>

                <div className="space-y-4 border-t border-gray-100 bg-[#fafcfe] p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">Products &amp; Certificates of Analysis</p>
                  {o.items.length === 0 && <p className="text-sm text-gray-400">Details will appear here once the order is fulfilled.</p>}
                  {o.items.map((it) => (
                    <div key={it.sku} className="overflow-hidden rounded-xl border border-gray-200 bg-white">
                      <div className="flex items-center gap-3 p-4">
                        <span className="grid h-8 w-8 place-items-center rounded-lg bg-ice text-brand"><FlaskConical className="h-4 w-4" /></span>
                        <div className="flex-1">
                          <p className="text-sm font-bold">{it.name}</p>
                          <p className="font-mono text-[11px] text-gray-400">{it.sku} • {it.size}{it.qty ? ` • Qty: ${it.qty}` : ""}</p>
                        </div>
                        {it.unitPrice && it.qty && <span className="text-sm font-bold">{money(it.unitPrice * it.qty)}</span>}
                      </div>
                      {it.coa && <CoaStrip sku={it.sku} purity={it.coa.purity} tested={it.coa.tested} />}
                    </div>
                  ))}
                  {o.breakdown && (
                    <dl className="space-y-1.5 rounded-xl border border-gray-200 bg-white p-4 text-xs text-gray-500">
                      <div className="flex justify-between"><dt>Subtotal</dt><dd>{money(o.breakdown.subtotal)}</dd></div>
                      {o.breakdown.discount > 0 && <div className="flex justify-between text-green-600"><dt>Discount</dt><dd>-{money(o.breakdown.discount)}</dd></div>}
                      <div className="flex justify-between"><dt>Shipping</dt><dd>{o.breakdown.shipping ? money(o.breakdown.shipping) : "FREE"}</dd></div>
                      <div className="flex justify-between border-t border-gray-100 pt-1.5 text-[13px] font-bold text-ink"><dt>Total</dt><dd>{money(o.total)}</dd></div>
                    </dl>
                  )}
                  {o.tracking && (
                    <p className="flex items-center gap-3 rounded-xl border border-line bg-ice p-3.5 text-xs"><Truck className="h-4 w-4 text-brand" /><span><b className="block">Tracking Number</b><span className="font-mono">{o.tracking}</span></span></p>
                  )}
                  <Link href={`/account/orders/${o.id}`} className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-gray-300 py-2.5 text-xs text-gray-500"><FileText className="h-3.5 w-3.5" />View Full Order Details &amp; Invoice<ArrowRight className="h-3 w-3" /></Link>
                </div>
              </details>
            </li>
          );
        })}
      </ul>
    </>
  );
}

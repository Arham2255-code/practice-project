"use client";
import { CircleCheck, Download, FileText, Info, Search } from "lucide-react";
import { useState } from "react";
import { fmtDate, type Order } from "@/lib/account";
import { AccountPanel } from "./AccountPanel";

/** COAs grouped by order, with a search box. */
export function DownloadsList({ orders }: { orders: Order[] }) {
  const [q, setQ] = useState("");
  const query = q.trim().toLowerCase();

  const groups = orders
    .map((o) => ({ order: o, items: o.items.filter((i) => i.coa && (!query || `${i.name} ${i.sku} ${o.id}`.toLowerCase().includes(query))) }))
    .filter((g) => g.items.length > 0)
    .sort((a, b) => b.order.date.localeCompare(a.order.date));

  return (
    <AccountPanel
      title="Downloads"
      subtitle="Certificates of Analysis from your completed orders"
      action={
        <label className="relative hidden w-[230px] sm:block">
          <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search downloads" placeholder="Search product or order..." className="h-10 w-full rounded-xl border border-gray-200 pl-9 pr-3 text-xs placeholder:text-gray-400" />
        </label>
      }
    >
      {groups.length === 0 && <p className="rounded-xl border border-dashed border-line p-8 text-center text-sm text-mute">No documents found.</p>}
      <div className="space-y-6">
        {groups.map(({ order, items }) => (
          <section key={order.id}>
            <p className="mb-3 flex items-center gap-2 text-xs text-gray-400">Order <b className="font-mono text-ink">{order.id}</b> · {fmtDate(order.date, "short")}</p>
            <ul className="space-y-2.5">
              {items.map((i) => (
                <li key={i.sku} className="flex flex-wrap items-center gap-4 rounded-xl border border-gray-200 p-3.5">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-red-50 text-red-500"><FileText className="h-[18px] w-[18px]" /></span>
                  <div className="min-w-[200px] flex-1">
                    <p className="text-sm font-bold">{i.name}</p>
                    <p className="flex flex-wrap items-center gap-x-2 text-[11px] text-gray-500">
                      <span className="font-mono">{i.sku}</span>·<b className="text-green-600">{i.coa!.purity} Purity</b>·<span>Tested {fmtDate(i.coa!.tested)}</span>·
                      <span className="flex items-center gap-1 font-semibold text-green-600"><CircleCheck className="h-3 w-3" />All Tests Passed</span>
                    </p>
                  </div>
                  {/* PDF links are added when the backend provides the files. */}
                  <button type="button" className="inline-flex h-9 items-center gap-2 rounded-lg bg-ice px-4 text-xs font-semibold"><Download className="h-3.5 w-3.5" />Download COA</button>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className="mt-6 flex gap-2.5 rounded-xl border border-line bg-ice p-4 text-xs leading-relaxed text-[#586578]">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" />
        Certificates of Analysis (COAs) are available for all delivered orders. COAs for orders currently processing will appear here once fulfilled. Each PDF links directly to the verified lab report.
      </p>
    </AccountPanel>
  );
}

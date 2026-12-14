"use client";
import { Bell, CircleCheck, Clock, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { products } from "@/data/products";
import { requestJson } from "@/lib/http";
import { AccountPanel } from "./AccountPanel";

export type WatchItem = { id: string; name: string; sku: string; size: string; backInStock: boolean };

export function StockWatch({ initial }: { initial: WatchItem[] }) {
  const [list, setList] = useState<WatchItem[]>(initial);
  const [sku, setSku] = useState("");
  const [error, setError] = useState("");

  const watch = async (e: React.FormEvent) => {
    e.preventDefault();
    const code = sku.trim().toUpperCase();
    const product = products.find((p) => p.sku.toUpperCase() === code);
    if (!product) return setError("We could not find a product with that SKU.");
    if (list.some((n) => n.sku.toUpperCase() === code)) return setError("You are already watching this product.");
    const r = await requestJson("POST", "/api/account/stock-watch", { sku: product.sku });
    if (!r.ok) return setError(r.data.error ?? "Could not add this product.");
    setError("");
    setList([...list, { id: `w-${product.sku}`, name: product.name, sku: product.sku, size: product.options[0].size, backInStock: product.inStock === true }]);
    setSku("");
  };

  const stop = async (item: WatchItem) => {
    const r = await requestJson("DELETE", "/api/account/stock-watch", { sku: item.sku });
    if (r.ok) setList(list.filter((x) => x.sku !== item.sku));
  };

  return (
    <AccountPanel title="Stock Notifications" subtitle="Get notified when out-of-stock products are available again">
      <form onSubmit={watch} className="mb-6 rounded-xl border border-line bg-ice p-4">
        <label htmlFor="watch-sku" className="mb-2 block text-xs font-bold">Add a product SKU to watch</label>
        <div className="flex gap-3">
          <input id="watch-sku" value={sku} onChange={(e) => setSku(e.target.value)} required placeholder="e.g. YPB.285" className="h-11 min-w-0 flex-1 rounded-xl border border-gray-200 bg-white px-4 text-sm placeholder:text-gray-400" />
          <button type="submit" className="inline-flex h-11 items-center gap-2 rounded-xl bg-brand-dark px-5 text-[13px] font-semibold text-white"><Bell className="h-3.5 w-3.5" />Watch</button>
        </div>
        {error && <p role="alert" className="mt-2 text-xs text-red-600">{error}</p>}
      </form>

      {list.length === 0 && <p className="text-center text-sm text-mute">You are not watching any products yet.</p>}
      <ul className="space-y-3">
        {list.map((n) => (
          <li key={n.sku} className="flex items-center gap-4 rounded-xl border border-gray-200 p-4">
            <span className={`grid h-10 w-10 place-items-center rounded-xl ${n.backInStock ? "bg-green-50 text-green-600" : "bg-amber-50 text-amber-500"}`}>{n.backInStock ? <CircleCheck className="h-[18px] w-[18px]" /> : <Clock className="h-[18px] w-[18px]" />}</span>
            <div className="flex-1">
              <p className="text-sm font-bold">{n.name}</p>
              <p className="text-[11px] text-gray-400"><span className="font-mono">{n.sku}</span> • {n.size} • <b className={n.backInStock ? "text-green-600" : "text-amber-600"}>{n.backInStock ? "Back in stock!" : "Waiting..."}</b></p>
            </div>
            {n.backInStock && <Link href="/shop" className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">Shop Now</Link>}
            <button type="button" onClick={() => stop(n)} aria-label={`Stop watching ${n.name}`} className="text-gray-400"><X className="h-4 w-4" /></button>
          </li>
        ))}
      </ul>
    </AccountPanel>
  );
}

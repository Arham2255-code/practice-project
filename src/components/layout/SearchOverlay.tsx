"use client";
import { Search, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { fromPrice, products } from "@/data/products";

/** Site-wide product search (header magnifier). Searches the product list in src/data/products.ts. */
export function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const query = q.trim().toLowerCase();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const results = useMemo(
    () => (query ? products.filter((p) => `${p.name} ${p.sku} ${p.category}`.toLowerCase().includes(query)).slice(0, 6) : []),
    [query],
  );

  if (!open) return null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) return;
    router.push(`/shop?q=${encodeURIComponent(q.trim())}`);
    onClose();
  };

  return (
    <div role="dialog" aria-modal="true" aria-label="Search products" onClick={onClose} className="fixed inset-0 z-50 bg-[#061830]/70 p-4 pt-24 backdrop-blur-sm">
      <div onClick={(e) => e.stopPropagation()} className="mx-auto w-full max-w-[560px] overflow-hidden rounded-2xl bg-white shadow-2xl">
        <form onSubmit={submit} className="flex items-center gap-3 border-b border-gray-100 px-5">
          <Search className="h-4 w-4 text-gray-400" aria-hidden />
          <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search products" placeholder="Search by product name, SKU or category..." className="h-14 min-w-0 flex-1 text-sm placeholder:text-gray-400 focus:outline-none" />
          <button type="button" onClick={onClose} aria-label="Close search" className="text-gray-400"><X className="h-4 w-4" /></button>
        </form>

        {query && results.length === 0 && <p className="p-6 text-center text-sm text-mute">No products found for “{q.trim()}”.</p>}
        {results.length > 0 && (
          <ul className="max-h-[360px] overflow-y-auto p-2">
            {results.map((p) => (
              <li key={p.slug}>
                <Link href={`/shop/${p.slug}`} onClick={onClose} className="flex items-center gap-4 rounded-xl p-3 hover:bg-ice">
                  <span className="grid h-12 w-10 place-items-center rounded-lg bg-[#f7f8fa]"><Image src={p.image} alt="" width={30} height={45} className="h-10 w-auto" /></span>
                  <span className="flex-1"><b className="block text-sm">{p.name}</b><span className="font-mono text-[11px] text-gray-400">{p.sku} · {p.category}</span></span>
                  <span className="text-sm font-bold text-brand">${fromPrice(p).toFixed(2)}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
        {query && results.length > 0 && (
          <Link href={`/shop?q=${encodeURIComponent(q.trim())}`} onClick={onClose} className="block border-t border-gray-100 px-5 py-3 text-center text-[13px] font-semibold text-brand">See all results in the shop →</Link>
        )}
        {!query && <p className="p-6 text-center text-sm text-gray-400">Start typing to search the catalog.</p>}
      </div>
    </div>
  );
}

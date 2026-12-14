"use client";
import { ChevronDown } from "lucide-react";
import { useMemo, useState } from "react";
import { CatalogCard } from "@/components/product/CatalogCard";
import { Pagination } from "@/components/ui/Pagination";
import { PAGE_SIZE, sortOptions } from "@/data/shop";
import type { Product } from "@/data/products";
import { applyFilters, defaultFilters, type ShopFilters } from "@/lib/shop";
import { ShopSidebar } from "./ShopSidebar";

export function ShopCatalog({ products, initialSearch = "" }: { products: Product[]; initialSearch?: string }) {
  const [filters, setFilters] = useState<ShopFilters>({ ...defaultFilters, search: initialSearch });
  const [page, setPage] = useState(1);

  const results = useMemo(() => applyFilters(products, filters), [products, filters]);
  const pageCount = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const current = Math.min(page, pageCount);
  const visible = results.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  // Any filter change sends the user back to page 1.
  const update = (patch: Partial<ShopFilters>) => {
    setFilters((f) => ({ ...f, ...patch }));
    setPage(1);
  };
  const goTo = (n: number) => {
    setPage(n);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[254px_1fr]">
      <ShopSidebar filters={filters} onChange={update} />

      <section>
        <div className="mb-5 flex items-center justify-between">
          <p className="text-sm text-gray-600">
            Showing <b className="text-ink">{visible.length}</b> of <b className="text-ink">{results.length}</b> products
          </p>
          <label className="relative">
            <span className="sr-only">Sort products</span>
            <select
              value={filters.sort}
              onChange={(e) => update({ sort: e.target.value })}
              className="h-[38px] appearance-none rounded-xl border border-gray-300 bg-white pl-4 pr-9 text-sm"
            >
              {sortOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2" />
          </label>
        </div>

        {visible.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-line p-10 text-center text-mute">No products match your filters.</p>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {visible.map((p) => <CatalogCard key={p.slug} product={p} />)}
          </div>
        )}

        <Pagination page={current} pageCount={pageCount} onChange={goTo} />
      </section>
    </div>
  );
}

"use client";
import { Download, Eye, FlaskConical, Search, ShieldCheck, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Container } from "@/components/ui/Container";
import { coaLibraryContent as c } from "@/data/coaLibrary";
import type { CoaRecord } from "@/data/coaRecords";
import { products } from "@/data/products";

const skuToSlug = new Map(products.map((p) => [p.sku, p.slug]));

export function CoaLibrary({ records, initialQuery = "" }: { records: CoaRecord[]; initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState("All Categories");
  const categories = useMemo(() => ["All Categories", ...Array.from(new Set(records.map((r) => r.category))).sort()], [records]);

  const q = query.trim().toLowerCase();
  const shown = records.filter((r) => (category === "All Categories" || r.category === category) && (!q || `${r.name} ${r.ref} ${r.category}`.toLowerCase().includes(q)));

  return (
    <>
      <div className="border-b border-line bg-ice">
        <Container className="flex max-w-[1216px] flex-wrap items-center justify-between gap-3 py-3 text-[13px] font-semibold">
          <p className="flex items-center gap-2"><FlaskConical className="h-3.5 w-3.5 text-brand" />{c.labLine}</p>
          <p className="flex items-center gap-2 text-brand"><ShieldCheck className="h-3.5 w-3.5" />{c.certified}</p>
        </Container>
        <Container className="flex max-w-[1216px] flex-wrap gap-3 pb-5 pt-1">
          <label className="relative min-w-[240px] flex-1">
            <Search className="absolute left-4 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-400" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search certificates" placeholder="Search by product name, YPB ref, batch, or category..." className="h-11 w-full rounded-xl border border-line bg-white pl-10 pr-4 text-sm placeholder:text-gray-400" />
          </label>
          <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Category" className="h-11 w-full rounded-xl border border-line bg-white px-4 text-sm sm:w-[200px]">
            {categories.map((x) => <option key={x}>{x}</option>)}
          </select>
        </Container>
      </div>

      <Container className="max-w-[1216px] py-8">
        <p className="mb-4 text-sm text-gray-500">Showing <b className="text-ink">{shown.length}</b> of <b className="text-ink">{records.length}</b> certificates</p>
        <div className="overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[860px] text-left text-sm">
            <thead className="bg-ice text-[11px] uppercase tracking-wider text-gray-400">
              <tr>{["Ref", "Product", "Category", "Purity", "Assay", "Actions"].map((h) => <th key={h} className="px-5 py-3.5 font-semibold">{h}</th>)}</tr>
            </thead>
            <tbody>
              {shown.map((r) => (
                <tr key={r.ref} className="border-t border-gray-100 odd:bg-white even:bg-[#fafcfe]">
                  <td className="px-5 py-4"><span className="rounded bg-gray-100 px-2 py-1 font-mono text-xs text-gray-500">{r.ref}</span></td>
                  <td className="px-5 py-4">
                    <p className="flex items-center gap-2 font-bold">{r.name}{r.verified && <span className="rounded-full bg-green-50 px-2 py-0.5 text-[10px] font-semibold text-green-700">Verified</span>}</p>
                    <p className="text-xs text-gray-400">{r.tested}</p>
                  </td>
                  <td className="px-5 py-4 text-[13px] text-gray-500">{r.category}</td>
                  <td className="px-5 py-4"><span className="rounded-full bg-ice px-2.5 py-1 text-xs font-bold">{r.purity}</span></td>
                  <td className="px-5 py-4 text-[13px] font-bold">{r.assay}</td>
                  <td className="px-5 py-4">
                    <div className="flex gap-2">
                      {/* The certificate pages and PDFs are linked here once the lab files exist. */}
                      <button type="button" className="inline-flex h-8 items-center gap-1.5 rounded-lg border-[1.5px] border-brand px-3 text-xs font-semibold text-brand"><Eye className="h-3 w-3" />View COA</button>
                      <Link href={skuToSlug.has(r.ref) ? `/shop/${skuToSlug.get(r.ref)}` : "/shop"} className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-brand-dark px-3 text-xs font-semibold text-white"><ShoppingCart className="h-3 w-3" />Add to Cart</Link>
                      <button type="button" className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-navy px-3 text-xs font-semibold text-white"><Download className="h-3 w-3" />PDF</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {shown.length === 0 && <p className="p-10 text-center text-sm text-mute">No certificates match your search.</p>}
        </div>
      </Container>
    </>
  );
}

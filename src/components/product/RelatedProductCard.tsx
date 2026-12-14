import Image from "next/image";
import Link from "next/link";
import { fromPrice, type Product } from "@/data/products";

/** Small horizontal card used in the "Related Products" row. */
export function RelatedProductCard({ product: p }: { product: Product }) {
  return (
    <Link href={`/shop/${p.slug}`} className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-4">
      <span className="grid h-16 w-16 shrink-0 place-items-center rounded-xl bg-[#f7f8fa]">
        <Image src={p.image} alt={p.name} width={40} height={60} className="h-12 w-auto" />
      </span>
      <span>
        <span className="block font-mono text-xs tracking-wider text-gray-400">{p.sku}</span>
        <span className="block text-[15px] font-bold leading-tight">{p.name}</span>
        <span className="block text-sm font-bold text-brand">${fromPrice(p).toFixed(2)}</span>
      </span>
    </Link>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Pill } from "@/components/ui/Pill";
import { fromPrice, type Product } from "@/data/products";

const money = (n: number) => `$${n.toFixed(2)}`;
const frame = "overflow-hidden rounded-[20px] border border-[#eceef2] bg-[#f7f8fa]";

/** One product, two layouts: "featured" (wide, with description) and "compact" (grid). */
export function ProductCard({ product: p, variant = "compact" }: { product: Product; variant?: "featured" | "compact" }) {
  if (variant === "featured") {
    return (
      <article className={`${frame} grid min-h-[273px] grid-cols-[1fr_120px] sm:grid-cols-[1fr_175px]`}>
        <div className="flex flex-col p-7 pr-0">
          <span className="font-display text-[11px] font-semibold tracking-[0.1em] text-brand">{p.category}</span>
          <h3 className="mb-2.5 mt-3.5 text-2xl font-bold tracking-tight">{p.name}</h3>
          <p className="max-w-[380px] text-sm leading-relaxed text-[#9aa3af]">{p.description}</p>
          <div className="mt-4 flex gap-1.5">
            {p.options.map((option) => <Pill key={option.size} className="border border-[#d9dde4] bg-white px-3 py-[3px] font-mono text-xs text-[#556]">{option.size}</Pill>)}
          </div>
          <div className="mt-auto flex items-end justify-between pr-[30px] pt-4">
            <div><p className="font-mono text-[13px] tracking-wider text-[#9aa3af]">{p.sku}</p><p className="font-display text-[26px] font-bold">{money(fromPrice(p))}</p></div>
            <Link href={`/shop/${p.slug}`} className="inline-flex h-[26px] items-center gap-2 rounded-full bg-[#0f2a4a] px-3.5 text-xs font-medium text-white"><ArrowRight className="h-[11px] w-[11px]" />View Product</Link>
          </div>
        </div>
        <div className="relative grid place-items-center bg-gradient-to-r from-[#f7f8fa] to-[#dedfe2]">
          <Pill className="absolute right-[18px] top-5 bg-white px-2.5 py-0.5 font-mono text-[11px] font-medium shadow-sm">{p.purity}</Pill>
          <Image src={p.image} alt={p.name} width={180} height={270} className="h-32 w-auto" />
        </div>
      </article>
    );
  }
  return (
    <article className={frame}>
      <div className="grid h-[152px] place-items-center bg-white"><Image src={p.image} alt={p.name} width={120} height={180} className="h-[100px] w-auto" /></div>
      <div className="px-[15px] pb-4 pt-5">
        <span className="font-display text-[11px] font-semibold tracking-[0.1em] text-brand">{p.category}</span>
        <h3 className="mb-0.5 mt-1 text-[15px] font-bold">{p.name}</h3>
        <p className="mb-3 font-mono text-xs tracking-wider text-[#9aa3af]">{p.sku}</p>
        <div className="flex items-center justify-between">
          <span className="font-display text-base font-bold">{money(fromPrice(p))}</span>
          <Link href={`/shop/${p.slug}`} aria-label={`View ${p.name}`} className="grid h-7 w-7 place-items-center rounded-full bg-[#0f2a4a] text-white"><ArrowRight className="h-3 w-3" /></Link>
        </div>
      </div>
    </article>
  );
}

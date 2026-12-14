"use client";
import { cn } from "@/lib/cn";
import type { ProductOption } from "@/data/products";

type Props = { options: ProductOption[]; value: string; onChange: (size: string) => void; large?: boolean };

/** Size buttons with price. Small = shop cards, large = product page. */
export function SizeSelector({ options, value, onChange, large = false }: Props) {
  if (options.length === 1 && !large) {
    return <span className="inline-block rounded-lg bg-brand-dark px-3 py-1.5 text-xs font-semibold text-white">{options[0].size}</span>;
  }
  return (
    <div role="radiogroup" className="flex flex-wrap gap-2">
      {options.map((o) => {
        const selected = o.size === value;
        return (
          <button
            key={o.size}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(o.size)}
            className={cn(
              "text-center leading-tight",
              large ? "rounded-xl px-5 py-2.5" : "rounded-lg px-3.5 py-1.5",
              selected ? "bg-brand-dark text-white" : "bg-gray-100 text-ink",
            )}
          >
            <span className={cn("block font-semibold", large ? "text-sm" : "text-xs")}>{o.size}</span>
            {options.length > 1 && (
              <span className={cn("block", large ? "text-xs" : "text-[11px]", selected ? "text-white/80" : "text-mute")}>${o.price.toFixed(2)}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
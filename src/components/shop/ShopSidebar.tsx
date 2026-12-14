import { Search } from "lucide-react";
import { OptionList } from "@/components/ui/OptionList";
import { priceRanges, purityLevels, shopCategories } from "@/data/shop";
import { defaultFilters, type ShopFilters } from "@/lib/shop";

type Props = { filters: ShopFilters; onChange: (patch: Partial<ShopFilters>) => void };

const heading = "mb-3 font-display text-xs font-bold tracking-wide text-ink";
const priceLabels = priceRanges.map((r) => r.label);

export function ShopSidebar({ filters, onChange }: Props) {
  const togglePurity = (label: string) =>
    onChange({ purity: filters.purity.includes(label) ? filters.purity.filter((l) => l !== label) : [...filters.purity, label] });

  return (
    <aside className="space-y-7">
      <div>
        <h2 className={heading}>Search</h2>
        <label className="relative block">
          <Search className="absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-400" />
          <input
            value={filters.search}
            onChange={(e) => onChange({ search: e.target.value })}
            placeholder="Search peptides..."
            className="h-[42px] w-full rounded-xl border border-gray-200 pl-10 pr-3 text-sm placeholder:text-gray-400"
          />
        </label>
      </div>

      <div>
        <h2 className={heading}>Category</h2>
        <OptionList label="Category" options={shopCategories} value={filters.category} onChange={(category) => onChange({ category })} />
      </div>

      <div>
        <h2 className={heading}>Price Range</h2>
        <OptionList label="Price range" options={priceLabels} value={filters.price} onChange={(price) => onChange({ price })} />
      </div>

      <div>
        <h2 className={heading}>Purity Level</h2>
        <div className="grid gap-3">
          {purityLevels.map((l) => (
            <label key={l.label} className="flex items-center gap-2 text-[13px] text-gray-700">
              <input type="checkbox" className="h-3 w-3 accent-[#1a4f8a]" checked={filters.purity.includes(l.label)} onChange={() => togglePurity(l.label)} />
              {l.label}
            </label>
          ))}
        </div>
      </div>

      <label className="flex items-center gap-2 text-[13px] font-semibold text-ink">
        <input type="checkbox" className="h-3 w-3 accent-[#1a4f8a]" checked={filters.inStockOnly} onChange={(e) => onChange({ inStockOnly: e.target.checked })} />
        In Stock Only
      </label>

      <button onClick={() => onChange(defaultFilters)} className="h-[42px] w-full rounded-xl border border-gray-200 bg-white text-sm text-mute">
        Clear All Filters
      </button>
    </aside>
  );
}
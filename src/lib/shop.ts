import { fromPrice, type Product } from "@/data/products";
import { priceRanges, purityLevels } from "@/data/shop";

export type ShopFilters = {
  search: string;
  category: string;
  price: string;
  purity: string[];
  inStockOnly: boolean;
  sort: string;
};

export const defaultFilters: ShopFilters = {
  search: "",
  category: "All Categories",
  price: "All Prices",
  purity: [],
  inStockOnly: false,
  sort: "default",
};

export function applyFilters(items: Product[], f: ShopFilters): Product[] {
  const q = f.search.trim().toLowerCase();
  const range = priceRanges.find((r) => r.label === f.price) ?? priceRanges[0];
  const minPurity = purityLevels.filter((l) => f.purity.includes(l.label)).map((l) => l.min);

  const result = items.filter((p) => {
    if (q && !`${p.name} ${p.sku} ${p.category}`.toLowerCase().includes(q)) return false;
    if (f.category !== "All Categories" && p.category !== f.category) return false;
    const price = fromPrice(p);
    if (price < range.min || price >= range.max) return false;
    if (minPurity.length && !minPurity.some((m) => parseFloat(p.purity) >= m)) return false;
    if (f.inStockOnly && p.inStock === false) return false;
    return true;
  });

  const sorted = [...result];
  if (f.sort === "price-asc") sorted.sort((a, b) => fromPrice(a) - fromPrice(b));
  if (f.sort === "price-desc") sorted.sort((a, b) => fromPrice(b) - fromPrice(a));
  if (f.sort === "name") sorted.sort((a, b) => a.name.localeCompare(b.name));
  return sorted;
}
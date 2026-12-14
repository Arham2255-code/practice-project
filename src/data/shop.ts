export const shopCategories = [
  "All Categories", "Growth Factors", "Nootropics", "Performance", "Metabolic",
  "Cosmetic", "Anti-Aging", "Healing & Recovery", "Hormonal", "Antioxidant", "Blends",
] as const;

export const priceRanges = [
  { label: "All Prices", min: 0, max: Infinity },
  { label: "Under $40", min: 0, max: 40 },
  { label: "$40 - $60", min: 40, max: 60 },
  { label: "$60 - $80", min: 60, max: 80 },
  { label: "$80+", min: 80, max: Infinity },
] as const;

export const purityLevels = [
  { label: "99% Purity", min: 99 },
  { label: "98% Purity", min: 98 },
] as const;

export const sortOptions = [
  { value: "default", label: "Default" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "name", label: "Name: A to Z" },
] as const;

export const PAGE_SIZE = 6;
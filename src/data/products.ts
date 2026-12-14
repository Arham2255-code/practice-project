export type ProductSpecs = { formula: string; weight: string; cas: string; storage: string };
export type ProductOption = { size: string; price: number };

export type Product = {
  slug: string;
  sku: string;
  name: string;
  category: string;
  description: string;
  options: ProductOption[];
  purity: string;
  image: string;
  inStock?: boolean;
    specs?: ProductSpecs;
};

/** Starting price shown on cards. */
export const fromPrice = (p: Product) => p.options[0].price;

// NOTE: descriptions marked "placeholder" are cut off in the Figma file; replace with the client's final copy.
export const products: Product[] = [
  // ---- home page products ----
  { slug: "ghrp-6-acetate", sku: "YPB.282", name: "GHRP-6 Acetate", category: "Growth Factors", purity: "99.9% Pure", image: "/images/products/ghrp-6.png",
    options: [{ size: "5mg", price: 34.99 }, { size: "10mg", price: 59.99 }], // TODO: 10mg price from client
    description: "Growth Hormone Releasing Peptide-6 Acetate — hexapeptide GH secretagogue. Stimulates GH release via ghrelin receptor agonism." },
  { slug: "vip-10mg", sku: "YPB.281", name: "VIP 10mg", category: "Healing & Recovery", purity: "99.9% Pure", image: "/images/products/vip.png",
    options: [{ size: "10mg", price: 66.99 }],
        specs: { formula: "C147H237N43O43S", weight: "3326.82 g/mol", cas: "37221-79-7", storage: "-20°C, protect from light" },
    description: "Vasoactive Intestinal Peptide — 28-amino acid neuropeptide. Research focuses on vasodilation, immune modulation, and neuroprotection." },
  { slug: "tesamorelin-10mg", sku: "YPB.279", name: "Tesamorelin 10mg", category: "Metabolic", purity: "99% Pure", image: "/images/products/tesamorelin.png",
    options: [{ size: "10mg", price: 69.99 }], description: "" },
  { slug: "survodutide-10mg", sku: "YPB.278", name: "Survodutide 10mg", category: "Metabolic", purity: "99% Pure", image: "/images/products/survodutide.png",
    options: [{ size: "10mg", price: 89.99 }], description: "" },
  { slug: "ara-290-10mg", sku: "YPB.277", name: "ARA-290 10mg", category: "Healing & Recovery", purity: "99% Pure", image: "/images/products/ara-290.png",
    options: [{ size: "10mg", price: 74.99 }], description: "" },
  { slug: "pnc-27-10mg", sku: "YPB.275", name: "PNC-27 10mg", category: "Anti-Aging", purity: "99% Pure", image: "/images/products/pnc-27.png",
    options: [{ size: "10mg", price: 84.99 }], description: "" },

  // ---- shop page products ----
  { slug: "wolverine-blend", sku: "YPB.217", name: "Wolverine Blend 10/10mg", category: "Blends", purity: "All Pass Pure", image: "/images/products/wolverine-blend.png",
    options: [{ size: "20mg", price: 64.99 }], description: "" },
  { slug: "tb-500", sku: "YPB.214", name: "TB-500", category: "Healing & Recovery", purity: "99.8% Pure", image: "/images/products/tb-500.png",
    options: [{ size: "5mg", price: 44.99 }, { size: "10mg", price: 64.99 }],
    description: "Thymosin Beta-4 Fragment (TB-500) — tissue repair and regeneration peptide. Extensively studied in preclinical models." /* placeholder */ },
  { slug: "tb-500-10mg", sku: "YPB.215", name: "TB-500 10mg", category: "Healing & Recovery", purity: "99.8% Pure", image: "/images/products/glow.png",
    options: [{ size: "10mg", price: 64.99 }], description: "" },
  { slug: "sermorelin-10mg", sku: "YPB.276", name: "Sermorelin 10mg", category: "Growth Factors", purity: "99.5% Pure", image: "/images/products/sermorelin.png",
    options: [{ size: "10mg", price: 64.99 }],
    description: "Synthetic analogue of GHRH — shortest fully functional fragment for GH stimulation research." /* placeholder */ },
  { slug: "bpc-157", sku: "YPB.212", name: "BPC-157", category: "Healing & Recovery", purity: "99.5% Pure", image: "/images/products/bpc-157.png",
    options: [{ size: "5mg", price: 34.99 }, { size: "10mg", price: 54.99 }, { size: "20mg", price: 79.99 }],
    description: "Body Protection Compound-157 — pentadecapeptide with potent healing and regenerative research applications." /* placeholder */ },
  { slug: "aod-9604-5mg", sku: "YPB.248", name: "AOD-9604 5mg", category: "Metabolic", purity: "99.2% Pure", image: "/images/products/aod-9604.png",
    options: [{ size: "5mg", price: 43.99 }],
    description: "C-terminal fragment of human growth hormone with fat-burning properties. Research focuses on lipid metabolism." /* placeholder */ },
];
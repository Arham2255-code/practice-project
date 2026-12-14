export type CoaRecord = {
  ref: string;        // matches the product SKU in the shop
  name: string;
  category: string;
  purity: string;     // e.g. "99.9%" (a few blends say "All Pass")
  assay: string;
  tested: string;     // display date
  verified: boolean;  // shows the small "Verified" badge
};

// Test results copied from the Figma file. The real certificates and PDFs come from the lab / backend.
export const coaRecords: CoaRecord[] = [
  { ref: "YPB.282", name: "GHRP-6 Acetate 5mg", category: "Growth Factors", purity: "99.9%", assay: "4.99mg", tested: "January 3, 2026", verified: false },
  { ref: "YPB.281", name: "VIP 10mg", category: "Healing & Recovery", purity: "99.9%", assay: "10.41mg", tested: "December 28, 2025", verified: false },
  { ref: "YPB.279", name: "Tesamorelin 10mg", category: "Metabolic", purity: "99.2%", assay: "10.14mg", tested: "January 3, 2026", verified: false },
  { ref: "YPB.278", name: "Survodutide 10mg", category: "Metabolic", purity: "99.4%", assay: "10.04mg", tested: "January 3, 2026", verified: false },
  { ref: "YPB.277", name: "ARA-290 10mg", category: "Healing & Recovery", purity: "99.8%", assay: "9.97mg", tested: "January 3, 2026", verified: false },
  { ref: "YPB.275", name: "PNC-27 10mg", category: "Anti-Aging", purity: "99.9%", assay: "9.92mg", tested: "January 3, 2026", verified: false },
  { ref: "YPB.274", name: "PT-141 10mg", category: "Hormonal", purity: "98.6%", assay: "11.08mg", tested: "December 28, 2025", verified: false },
  { ref: "YPB.273", name: "Pinealon 20mg", category: "Nootropics", purity: "99.6%", assay: "20.50mg", tested: "December 28, 2025", verified: false },
  { ref: "YPB.272", name: "SNAP-8 10mg", category: "Cosmetic", purity: "99.7%", assay: "10.69mg", tested: "February 27, 2026", verified: true },
  { ref: "YPB.271", name: "MOTS-c 40mg", category: "Metabolic", purity: "99.8%", assay: "39.68mg", tested: "February 27, 2026", verified: true },
  { ref: "YPB.270", name: "Melanotan-II 10mg", category: "Hormonal", purity: "99.7%", assay: "11.28mg", tested: "February 27, 2026", verified: true },
  { ref: "YPB.269", name: "Mazdutide 100mg", category: "Metabolic", purity: "99.6%", assay: "105.19mg", tested: "February 27, 2026", verified: true },
  { ref: "YPB.268", name: "4X Blend 10ml (120mg/ml) Blend", category: "Blends", purity: "All Pass", assay: "All Pass", tested: "February 27, 2026", verified: true },
  { ref: "YPB.267", name: "8X Blend 10ml (196mg/ml) Blend", category: "Blends", purity: "All Pass", assay: "All Pass", tested: "February 27, 2026", verified: true },
  { ref: "YPB.266", name: "Kisspeptin-10 10mg", category: "Hormonal", purity: "99.1%", assay: "10.19mg", tested: "January 3, 2026", verified: false },
  { ref: "YPB.265", name: "KPV 10mg", category: "Healing & Recovery", purity: "99.5%", assay: "10.39mg", tested: "February 27, 2026", verified: true },
  { ref: "YPB.264", name: "KLOW Blend 50:10:10:10mg Blend", category: "Blends", purity: "99.2%", assay: "All Pass", tested: "March 21, 2026", verified: false },
  { ref: "YPB.261", name: "Hexarelin Acetate 5mg", category: "Growth Factors", purity: "99.4%", assay: "5.29mg", tested: "February 27, 2026", verified: true },
  { ref: "YPB.259", name: "Glutathione 1,500mg", category: "Antioxidant", purity: "99.8%", assay: "1,798.7mg", tested: "February 27, 2026", verified: true },
  { ref: "YPB.257", name: "GHRP-6 Acetate 10mg", category: "Growth Factors", purity: "98.5%", assay: "5.86mg", tested: "December 28, 2025", verified: false },
  { ref: "YPB.255", name: "FOX04-DRI 10mg", category: "Anti-Aging", purity: "99.5%", assay: "10.30mg", tested: "February 27, 2026", verified: true },
  { ref: "YPB.254", name: "KLOW 80mg Blend", category: "Blends", purity: "All Pass", assay: "All Pass", tested: "December 28, 2025", verified: true },
  { ref: "YPB.253", name: "Epitalon 10mg", category: "Anti-Aging", purity: "99.3%", assay: "12.45mg", tested: "March 21, 2026", verified: false },
  { ref: "YPB.252", name: "DSIP 5mg", category: "Nootropics", purity: "98.8%", assay: "5.39mg", tested: "December 28, 2025", verified: false },
  { ref: "YPB.251", name: "Vitamin B-12 10ml (1mg/10ml)", category: "Metabolic", purity: "99.0%", assay: "10.15mg", tested: "February 27, 2026", verified: true },
  { ref: "YPB.233", name: "GDF-8 Antimyostatin Antibody 1mg", category: "Growth Factors", purity: "99.1%", assay: "1.05mg", tested: "January 14, 2026", verified: false },
  { ref: "YPB.231", name: "Thymosin Alpha-1 10mg", category: "Healing & Recovery", purity: "99.5%", assay: "10.10mg", tested: "February 27, 2026", verified: true },
  { ref: "YPB.230", name: "DSIP 15mg", category: "Nootropics", purity: "99.4%", assay: "15.44mg", tested: "January 14, 2026", verified: false },
  { ref: "YPB.229", name: "Semax 10mg", category: "Nootropics", purity: "99.9%", assay: "10.35mg", tested: "March 21, 2026", verified: false },
  { ref: "YPB.228", name: "Selank 10mg", category: "Nootropics", purity: "99.6%", assay: "10.01mg", tested: "January 14, 2026", verified: false },
  { ref: "YPB.227", name: "MOTS-c 10mg", category: "Metabolic", purity: "99.6%", assay: "10.05mg", tested: "February 27, 2026", verified: true },
  { ref: "YPB.224", name: "NAD+ 1,000mg", category: "Anti-Aging", purity: "99.5%", assay: "1,062.2mg", tested: "January 14, 2026", verified: false },
  { ref: "YPB.223", name: "NAD+ 500mg", category: "Anti-Aging", purity: "99.4%", assay: "515.92mg", tested: "January 14, 2026", verified: false },
  { ref: "YPB.222", name: "GHK-Cu 100mg", category: "Cosmetic", purity: "99.5%", assay: "110.97mg", tested: "March 21, 2026", verified: false },
  { ref: "YPB.247", name: "5-Amino-1-MQ 50mg", category: "Metabolic", purity: "98.7%", assay: "54.21mg", tested: "December 28, 2025", verified: false },
  { ref: "YPB.246", name: "SS-31 50mg", category: "Anti-Aging", purity: "99.5%", assay: "51.68mg", tested: "February 27, 2026", verified: true },
  { ref: "YPB.245", name: "SS-31 10mg", category: "Anti-Aging", purity: "99.3%", assay: "10.27mg", tested: "January 14, 2026", verified: false },
  { ref: "YPB.244", name: "LL37 5mg", category: "Healing & Recovery", purity: "99.6%", assay: "5.14mg", tested: "December 28, 2025", verified: false },
  { ref: "YPB.243", name: "SLU-PP-332 5mg", category: "Metabolic", purity: "99.1%", assay: "5.19mg", tested: "December 28, 2025", verified: false },
  { ref: "YPB.242", name: "5-Amino-1-MQ 5mg", category: "Metabolic", purity: "98.5%", assay: "5.15mg", tested: "December 28, 2025", verified: false },
  { ref: "YPB.241", name: "Cagrilintide 10mg", category: "Metabolic", purity: "99.9%", assay: "10.69mg", tested: "January 3, 2026", verified: false },
  { ref: "YPB.238", name: "2X Blend CJC/Ipa 5mg/5mg Blend", category: "Blends", purity: "All Pass", assay: "All Pass", tested: "January 3, 2026", verified: false },
  { ref: "YPB.237", name: "BPC-157 20mg", category: "Healing & Recovery", purity: "99.7%", assay: "21.74mg", tested: "February 27, 2026", verified: true },
  { ref: "YPB.221", name: "GHK-Cu 50mg", category: "Cosmetic", purity: "99.1%", assay: "51.63mg", tested: "January 14, 2026", verified: false },
  { ref: "YPB.220", name: "CJC-1295 w/DAC 5mg", category: "Growth Factors", purity: "99.1%", assay: "4.96mg", tested: "January 14, 2026", verified: false },
  { ref: "YPB.219", name: "CJC-1295 w/out DAC 10mg", category: "Growth Factors", purity: "99.9%", assay: "10.16mg", tested: "January 14, 2026", verified: false },
  { ref: "YPB.218", name: "GLOW Blend 70mg Blend", category: "Blends", purity: "All Pass", assay: "All Pass", tested: "January 14, 2026", verified: false },
  { ref: "YPB.217", name: "Wolverine Blend 10/10mg Blend", category: "Blends", purity: "All Pass", assay: "All Pass", tested: "February 27, 2026", verified: true },
  { ref: "YPB.216", name: "Wolverine Blend 5/5mg Blend", category: "Blends", purity: "All Pass", assay: "All Pass", tested: "January 14, 2026", verified: false },
  { ref: "YPB.215", name: "TB-500 10mg", category: "Healing & Recovery", purity: "99.8%", assay: "10.16mg", tested: "March 21, 2026", verified: false },
  { ref: "YPB.214", name: "TB-500 5mg", category: "Healing & Recovery", purity: "99.8%", assay: "5.47mg", tested: "March 21, 2026", verified: false },
  { ref: "YPB.276", name: "Sermorelin 10mg", category: "Growth Factors", purity: "99.5%", assay: "10.20mg", tested: "February 27, 2026", verified: true },
  { ref: "YPB.212", name: "BPC-157 5mg", category: "Healing & Recovery", purity: "99.5%", assay: "5.00mg", tested: "January 14, 2026", verified: false },
  { ref: "YPB.248", name: "AOD-9604 5mg", category: "Metabolic", purity: "99.2%", assay: "5.66mg", tested: "February 27, 2026", verified: true },
];

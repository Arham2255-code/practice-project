import { ShieldCheck, TestTube, FileText, Truck, Sprout, Brain, HeartPulse, Clock, SquarePlus, Sparkles, Activity, type LucideIcon } from "lucide-react";

export const heroStats = [
  { value: "60+", label: "Research Peptides" },
  { value: "99%+", label: "Average Purity" },
  { value: "100%", label: "COA Documented" },
  { value: "48h", label: "U.S. Shipping" },
];

export const features: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: ShieldCheck, title: "Quality Assured", text: "Consistent quality you can rely on" },
  { icon: TestTube, title: "3rd Party Tested", text: "Independent lab verification on every batch" },
  { icon: FileText, title: "Full COA Included", text: "Certificate of Analysis with every order" },
  { icon: Truck, title: "Fast Shipping", text: "Cold-chain shipping within 48 hours" },
];

export const categories: { icon: LucideIcon; name: string; count: number }[] = [
  { icon: Sprout, name: "Growth Factors", count: 8 },
  { icon: Brain, name: "Cognitive Research Compounds", count: 10 },
  { icon: HeartPulse, name: "Metabolic Research Peptides", count: 10 },
  { icon: Clock, name: "Longevity Research Compounds", count: 6 },
  { icon: SquarePlus, name: "Cellular Research Peptides", count: 8 },
  { icon: Sparkles, name: "Dermal Research Compounds", count: 5 },
  { icon: Activity, name: "Physiology Research Peptides", count: 4 },
  { icon: TestTube, name: "Endocrine Research Compounds", count: 7 },
];

export const coaChecklist = [
  "HPLC purity analysis (>98% minimum)",
  "Mass spectrometry identity confirmation",
  "Amino acid composition analysis",
  "Endotoxin and sterility testing",
  "Downloadable PDF format",
];

export const coaSample = {
  title: "Certificate of Analysis",
  subtitle: "BPC-157 | Batch #2024-001",
  rows: [
    ["Product Name", "BPC-157"], ["SKU", "YPB-001"], ["Purity (HPLC)", "99.2%"],
    ["Molecular Weight", "1419.53 g/mol"], ["CAS Number", "137525-51-0"],
    ["Appearance", "White lyophilized powder"], ["Test Date", "March 2024"],
  ] as [string, string][],
};

export const protocolPreview = [
  { icon: SquarePlus, title: "BPC-157 Tissue Repair Protocol", sub: "Healing & Recovery" },
  { icon: HeartPulse, title: "MOTS-c Metabolic Enhancement", sub: "Metabolic Research" },
  { icon: Clock, title: "Epithalon Longevity Protocol", sub: "Longevity Research" },
];
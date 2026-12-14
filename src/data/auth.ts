import { FileText, FlaskConical, ShieldCheck, type LucideIcon } from "lucide-react";

// Placeholder list: the Figma dropdown is closed, so the real options must come from the client.
export const institutionTypes = [
  "University",
  "Research Institute",
  "Pharmaceutical Company",
  "Biotech Company",
  "Contract Research Organization",
  "Government Laboratory",
  "Other",
];

// Demo value copied from the design. A real welcome code must be created by the backend per user.
export const demoWelcomeCode = "WELCOME-FPU8Z";

export const accessBenefits: { icon: LucideIcon; text: string }[] = [
  { icon: FlaskConical, text: "Access 60+ research-grade peptides" },
  { icon: FileText, text: "Download full Certificates of Analysis" },
  { icon: ShieldCheck, text: "Verified institution pricing & ordering" },
];

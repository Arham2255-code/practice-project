// ---------------------------------------------------------------------------------------------
// CONTENT FOR THE RESEARCH PROTOCOLS PAGE: filled in by the client, not by the developer.
// The page below is only the container. Every protocol (compounds, regimens, durations, sources)
// must come from the client's own reviewed text. Do not publish claims that cannot be sourced.
// ---------------------------------------------------------------------------------------------

export type Compound = { name: string; detail: string };

export type Stack = {
  id: string;
  title: string;
  category: string;
  summary: string;
  free?: boolean;       // free stacks are readable without a subscription
  compounds: Compound[];
  pdfUrl?: string;
};

export const stacks: Stack[] = [];

export const protocolsContent = {
  badge: "",
  title: "Research Protocols",
  subtitle: "",
  disclaimer: "For qualified researchers only. Not medical advice. Consult your medical provider.",
  primaryCta: "Get Full Access — $30/year",
  secondaryCta: "Browse Protocols Free",
  libraryTitle: "Protocol Library",
  emptyText: "No protocols have been added yet.",
};

export const unlockPlans = ["Annual Access — $30/year (Best Value)"];
export const unlockBenefits = [
  "Instant access to 9+ expert protocols",
  "PDF downloads for every protocol",
  "Monthly new protocol releases",
  "Cancel anytime",
];

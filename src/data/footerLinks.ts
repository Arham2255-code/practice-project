export type FooterLink = { label: string; href: string };

/** Footer link columns. Add a page here and it appears in the footer everywhere. */
export const quickLinks: FooterLink[] = [
  { label: "Shop All Products", href: "/shop" },
  { label: "COA Library", href: "/coas" },
  { label: "Peptide Calculator", href: "/peptide-calculator" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "FAQ", href: "/faq" },
];

export const complianceLinks: FooterLink[] = [
  { label: "Terms of Service", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Research Use Only", href: "/research-use" },
  { label: "Shipping Policy", href: "/shipping" },
  { label: "Return Policy", href: "/returns" },
  { label: "COA Verification", href: "/coa-verification" },
];

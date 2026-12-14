export const siteConfig = {
  name: "AminomaxPro",
  topBanner: "For Research Purposes Only • Not For Human Consumption",
  nav: [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/shop" },
    { label: "Research Protocols", href: "/research-protocols" },
    { label: "COAs", href: "/coas" },
    { label: "Peptide Calculator", href: "/peptide-calculator" },
    { label: "About Us", href: "/about" },
    { label: "Contact Us", href: "/contact" },
  ],
  footer: {
    blurb: "Supplying research-grade peptides to verified research institutions worldwide. All products are for research use only.",
    quickLinks: [
      { label: "Shop All Products", href: "/shop" },
      { label: "COA Library", href: "/coas" },
      { label: "Peptide Calculator", href: "/peptide-calculator" },
      { label: "About Us", href: "/about" },
      { label: "Contact Us", href: "/contact" },
      { label: "FAQ", href: "/faq" },
    ],
    compliance: [
      { label: "Terms of Service", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Research Use Only", href: "/research-use" },
      { label: "Shipping Policy", href: "/shipping" },
      { label: "Return Policy", href: "/returns" },
      { label: "COA Verification", href: "/coa-verification" },
    ],
    copyright: "© 2026 AminomaxPro. All rights reserved. For research use only. Not for human consumption.",
    badges: ["Trusted Source", "3rd Party Tested", "Full COA"],
  },
} as const;

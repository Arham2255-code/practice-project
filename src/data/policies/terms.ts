import heroImage from "@/assets/heroes/terms.jpg";
import type { PolicyContent } from "./types";

export const terms: PolicyContent = {
  badge: "Legal",
  title: "Terms & Conditions",
  subtitle: "Last updated: April 2026 — Please read these terms carefully before using our website or purchasing our products.",
  heroImage,
  intro: {
    title: "Introduction",
    // The Figma text is cut off after "bound by the…"; the ending below is a placeholder.
    body: "Please carefully review these Terms and Conditions before using our website and purchasing our products. By accessing or using our website and products, you agree to comply with and be bound by the following terms and conditions.",
  },
  sections: [
    {
      title: "Acceptance of Terms",
      body: "By using our website and purchasing our products, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions. If you do not agree, please refrain from using our website and products.",
    },
    {
      title: "Intended Use",
      body: "Our products are intended solely for laboratory research purposes and are not intended for human consumption, diagnostic, therapeutic, or any other non-research purposes. You must be at least 21 years old to purchase our products and are responsible for ensuring compliance with applicable laws and regulations.",
    },
    {
      title: "Prohibited Use",
      body: "Using our products for purposes other than legitimate laboratory research is strictly prohibited. Misuse or violation of this policy may result in immediate account termination and cooperation with law enforcement or regulatory agencies.",
    },
    {
      title: "Disclaimer of Liability",
      body: "We provide our products with care and quality, but make no representations or warranties regarding their suitability for specific research purposes. You acknowledge that use of our products is at your own risk, and we shall not be liable for any damages, losses, or adverse events arising from their use.",
    },
    {
      title: "Changes to Terms",
      body: "We reserve the right to update or modify these Terms and Conditions at any time. Your continued use of our website and products after posting changes constitutes your acceptance of those changes. It is your responsibility to periodically review these terms for updates.",
    },
  ],
  contact: {
    text: "If you have any questions or concerns about these Terms and Conditions, please contact us at:",
    email: "cs@aminomaxpro.com",
  },
};

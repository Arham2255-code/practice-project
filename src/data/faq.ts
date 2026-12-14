import { CreditCard, FlaskConical, Headset, Truck, type LucideIcon } from "lucide-react";

export type FaqCategory = { id: string; title: string; icon: LucideIcon; questions: string[] };

// The Figma file only shows the questions (the answers are collapsed), so answers
// live in `faqAnswers` below and are empty until the client supplies the final text.
export const faqCategories: FaqCategory[] = [
  {
    id: "manual-payment", title: "Manual Payment Process", icon: CreditCard,
    questions: [
      "What payment methods do you accept?",
      "How does paying with Zelle, Venmo, or Cash App work?",
      "Where do I send my payment?",
      "What do I write in the payment note?",
      "Where do I send my payment screenshot?",
      "How long does manual payment verification take?",
      "What if I forget to send the screenshot?",
      "Can I pay with a credit card instead?",
    ],
  },
  {
    id: "orders-shipping", title: "Orders & Shipping", icon: Truck,
    questions: ["How long does shipping take?", "How do I track my order?", "Do you ship internationally?", "What if my order arrives damaged?"],
  },
  {
    id: "products-quality", title: "Products & Quality", icon: FlaskConical,
    questions: ["Are your peptides research grade?", "Where can I find the COA for my product?", "Are your products for human consumption?"],
  },
  {
    id: "account-support", title: "Account & Support", icon: Headset,
    questions: ["How do I create an account?", "How does the rewards program work?", "How do I contact support?"],
  },
];

/** Answers by exact question text. Missing = placeholder is shown. */
export const faqAnswers: Record<string, string> = {};

export const faqPlaceholder = "The answer to this question will be added soon.";

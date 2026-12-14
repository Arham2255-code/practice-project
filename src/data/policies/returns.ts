import { ArrowLeft, Mail, MessageSquare, RefreshCw, Timer, Truck, Wallet } from "lucide-react";
import heroImage from "@/assets/heroes/returns.jpg";
import type { PolicyContent } from "./types";

export const returns: PolicyContent = {
  badge: "Legal",
  title: "Return Policy",
  subtitle: "Last updated: April 2026 — We stand behind every product we ship. Here’s how we handle issues with your order.",
  heroImage,
  facts: [
    { icon: Timer, label: "Claim Window", value: "48 hours" },
    { icon: RefreshCw, label: "Resolution Time", value: "1–2 business days" },
    { icon: Wallet, label: "Refund Time", value: "3–5 business days" },
    { icon: Mail, label: "Submit Claims To", value: "cs@aminomaxpro.com" },
  ],
  notice: {
    tone: "warning",
    title: "Important: 48-Hour Claim Window",
    body: "All damage, defect, and missing item claims must be submitted within **48 hours of delivery**. Claims submitted after this window cannot be processed. Please inspect your order immediately upon receipt.",
  },
  sections: [
    { title: "General Return Policy", body: "Due to the nature of our research-grade peptide products and strict quality control requirements, all sales are considered final. We do not accept returns or exchanges on opened or used products. However, we stand behind the quality of every product we ship and will work with you to resolve any legitimate issues with your order." },
    { title: "Eligible Refund Situations", body: "We will issue a full refund or replacement in the following circumstances: (1) You received the wrong product or wrong quantity. (2) Your order arrived visibly damaged or compromised during shipping. (3) Your product has a verifiable quality defect confirmed by our team. (4) Your order was lost in transit and confirmed undeliverable by UPS. All claims must be submitted within 48 hours of the delivery date." },
    { title: "Non-Refundable Situations", body: "Refunds will not be issued in the following cases: products that have been opened, used, or tampered with; orders where an incorrect shipping address was provided by the customer; orders refused at delivery without prior authorization; dissatisfaction based on research outcomes or results, as peptide efficacy varies by application; or claims submitted more than 48 hours after delivery." },
    { title: "How to Submit a Claim", body: "To initiate a refund or replacement claim, email cs@aminomaxpro.com within 48 hours of delivery. Include your order number in the subject line, a clear description of the issue, and photos of the product and packaging (required for damage claims). Our team will review your claim and respond within 1–2 business days with next steps." },
    { title: "Replacements vs. Refunds", body: "Where possible, we prefer to resolve issues by sending a replacement product at no additional cost. If a replacement is not feasible (e.g., item is out of stock), we will issue a full refund to your original payment method. For manual payment methods (Zelle, Venmo, Cash App), refunds will be returned via the same payment method used for the original purchase." },
    { title: "Refund Processing Time", body: "Once your claim is approved, refunds are processed within 3–5 business days. For credit/debit card payments, the refund will appear on your statement within 5–10 business days depending on your bank. For manual payment methods (Zelle, Venmo, Cash App), refunds are typically sent within 1–2 business days of approval." },
    { title: "Quality Guarantee", body: "Every product we ship is backed by a Certificate of Analysis (COA) confirming purity and identity. If you have concerns about product quality that are supported by independent third-party testing, please contact us with the test results and we will review your case on an individual basis. We take product quality seriously and will always work to make things right." },
    { title: "Contact & Escalations", body: "If you are unsatisfied with the resolution offered by our support team, you may request an escalation by replying to your support email thread and asking to speak with a manager. We are committed to fair and transparent resolution of all customer concerns and will do our best to reach a satisfactory outcome." },
  ],
  contact: {
    title: "Need to Submit a Claim?",
    text: "Email us within 48 hours of delivery with your order number and photos. We’ll get back to you within 1–2 business days.",
    email: "cs@aminomaxpro.com",
  },
  bottomLinks: [
    { icon: ArrowLeft, label: "Back to Home", href: "/" },
    { icon: Truck, label: "Shipping Policy", href: "/shipping" },
    { icon: MessageSquare, label: "Contact Support", href: "/contact" },
  ],
};

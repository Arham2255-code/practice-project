import { ArrowLeft, Ban, Lock, MailX, MessageSquare, ScrollText, ShieldCheck, UserCheck } from "lucide-react";
import heroImage from "@/assets/heroes/privacy.jpg";
import type { PolicyContent } from "./types";

export const privacy: PolicyContent = {
  badge: "Legal",
  badgeIcon: ShieldCheck,
  title: "Privacy Policy",
  subtitle: "Last updated: April 2026 — Your privacy matters to us. This policy explains how we collect, use, and protect your information.",
  heroImage,
  intro: {
    icon: ShieldCheck,
    title: "Our Commitment to Your Privacy",
    body: "AminomaxPro is committed to protecting your personal information and being transparent about how we use it. This Privacy Policy applies to all information collected through our website, products, and services. By using our website, you consent to the practices described in this policy.",
  },
  tags: [
    { icon: Ban, label: "We never sell your data" },
    { icon: Lock, label: "SSL encrypted" },
    { icon: UserCheck, label: "You control your data" },
    { icon: MailX, label: "No spam, ever" },
  ],
  sections: [
    { title: "Information We Collect", body: "We collect information you provide directly to us when you create an account, place an order, or contact our support team. This includes your name, email address, shipping address, phone number, and payment information. We also automatically collect certain technical data such as your IP address, browser type, device information, and pages visited on our website." },
    { title: "How We Use Your Information", body: "We use the information we collect to process and fulfill your orders, send order confirmations and shipping updates, respond to your inquiries and support requests, send research updates and promotional communications (only if you opt in), improve our website and product offerings, and comply with applicable legal obligations." },
    { title: "Information Sharing", body: "We do not sell, trade, or rent your personal information to third parties. We may share your information with trusted service providers who assist us in operating our website and fulfilling orders (such as shipping carriers and payment processors), but only to the extent necessary to perform those services. All third-party partners are required to maintain the confidentiality of your information." },
    { title: "Cookies & Tracking", body: "Our website uses cookies and similar tracking technologies to enhance your browsing experience, remember your preferences, and analyze site traffic. We use session cookies (which expire when you close your browser) and persistent cookies (which remain on your device). You can control cookie settings through your browser preferences; however, disabling cookies may affect certain website functionality." },
    { title: "Data Security", body: "We implement industry-standard security measures to protect your personal information, including SSL/TLS encryption for all data transmitted through our website, secure storage of sensitive data, and restricted access to personal information by authorized personnel only. While we take reasonable precautions, no method of transmission over the internet is 100% secure." },
    { title: "Data Retention", body: "We retain your personal information for as long as necessary to fulfill the purposes outlined in this Privacy Policy, comply with legal obligations, resolve disputes, and enforce our agreements. Order records are typically retained for a minimum of 7 years for accounting and legal compliance purposes. You may request deletion of your account and associated data at any time by contacting us." },
    { title: "Your Rights", body: "You have the right to access, correct, or delete your personal information at any time. You may also opt out of marketing communications by clicking the unsubscribe link in any email we send, or by contacting us directly. Residents of certain jurisdictions (including California under CCPA and the EU under GDPR) may have additional rights regarding their personal data. Please contact us to exercise any of these rights." },
    { title: "Third-Party Links", body: "Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of those sites. We encourage you to review the privacy policies of any third-party sites you visit." },
    { title: "Changes to This Policy", body: "We may update this Privacy Policy from time to time to reflect changes in our practices or applicable laws. We will notify you of significant changes by posting the updated policy on our website with a revised effective date. Your continued use of our website after any changes constitutes your acceptance of the updated policy." },
  ],
  contact: {
    title: "Privacy Questions?",
    text: "If you have any questions about this Privacy Policy or how we handle your data, reach out to us directly.",
    email: "cs@aminomaxpro.com",
  },
  bottomLinks: [
    { icon: ArrowLeft, label: "Back to Home", href: "/" },
    { icon: ScrollText, label: "Terms of Service", href: "/terms" },
    { icon: MessageSquare, label: "Contact Support", href: "/contact" },
  ],
};

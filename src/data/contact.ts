import { Clock, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";

export const contactSubjects = [
  "General Inquiry",
  "Order Support",
  "COA Request",
  "Institution Verification",
  "Shipping Question",
  "Other",
]; // placeholder list: the Figma dropdown is closed, so the real options must come from the client

export const contactInfo: { icon: LucideIcon; title: string; lines: string[] }[] = [
  { icon: Mail, title: "Email", lines: ["cs@aminomaxpro.com", "orders@aminomaxpro.com"] },
  { icon: Phone, title: "Phone", lines: ["+1 (800) 555-PEPTIDE", "Mon-Fri, 9AM - 5PM EST"] },
  // The Figma file shows this address with a stray "&nbsp;" typed into it; cleaned up here.
  { icon: MapPin, title: "Address", lines: ["1615 Lakes Parkway Suit C, Lawrenceville GA 30043"] },
  { icon: Clock, title: "Business Hours", lines: ["Monday - Friday: 9:00 AM - 5:00 PM EST", "Saturday - Sunday: Closed"] },
];

export const contactFaq = [
  { q: "Who can purchase from AminomaxPro?", a: "We supply exclusively to verified research institutions, universities, pharmaceutical companies, and licensed laboratories." },
  { q: "How do I get a COA for my order?", a: "Every product includes a downloadable COA. You can also access all COAs from our COA Library page." },
  { q: "What is your shipping policy?", a: "We ship via cold-chain courier within 48 hours of order confirmation. International shipping available." },
];

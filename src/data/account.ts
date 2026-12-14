import { Gift, Ticket, Truck, type LucideIcon } from "lucide-react";
import type { Order } from "@/lib/account";

// Everything in this file is demo data copied from the Figma file.
// It will be replaced by real data from the backend.

export const demoUser = { name: "zain", email: "zain@example.com" };

export const orders: Order[] = [
  {
    id: "YPB-K4M2NX", date: "2026-04-15", status: "delivered", total: 148.47, itemCount: 2, deliveredOn: "2026-04-19",
    tracking: "1Z999AA10123456784",
    breakdown: { subtotal: 164.97, discount: 16.5, shipping: 0, coupon: "WELCOME-K4M2N" },
    items: [
      { name: "BPC-157 20mg", sku: "YPB.237", size: "20mg", qty: 2, unitPrice: 49.99, coa: { purity: "99.7%", tested: "2026-02-27" } },
      { name: "TB-500 (Thymosin Beta-4) 10mg", sku: "YPB.215", size: "10mg", qty: 1, unitPrice: 64.99, coa: { purity: "99.8%", tested: "2026-03-21" } },
    ],
  },
  {
    id: "YPB-R7T9QZ", date: "2026-03-28", status: "delivered", total: 179.96, itemCount: 2,
    items: [
      { name: "Sermorelin 10mg", sku: "YPB.276", size: "10mg", coa: { purity: "99.5%", tested: "2026-02-27" } },
      { name: "CJC-1295 w/DAC 5mg", sku: "YPB.220", size: "5mg", coa: { purity: "99.1%", tested: "2026-01-14" } },
    ],
  },
  {
    id: "YPB-B2W5LP", date: "2026-03-10", status: "delivered", total: 148.96, itemCount: 2,
    items: [
      { name: "Epitalon 10mg", sku: "YPB.253", size: "10mg", coa: { purity: "99.3%", tested: "2026-03-21" } },
      { name: "GHK-Cu 100mg", sku: "YPB.222", size: "100mg", coa: { purity: "99.5%", tested: "2026-03-21" } },
    ],
  },
  {
    id: "YPB-X1C8VF", date: "2026-04-18", status: "shipped", total: 244.97, itemCount: 2,
    items: [
      { name: "MOTS-c 10mg", sku: "YPB.227", size: "10mg", coa: { purity: "99.6%", tested: "2026-02-27" } },
      { name: "SS-31 10mg", sku: "YPB.245", size: "10mg", coa: { purity: "99.3%", tested: "2026-01-14" } },
    ],
  },
  { id: "YPB-D3H6YA", date: "2026-04-20", status: "processing", total: 125.96, itemCount: 2, items: [] },
];

// Shared by every order in the demo (the Figma file shows one).
export const demoShipTo = {
  name: "Dr. James Harrington", company: "BioTech Research Labs", line1: "1420 Harbor Blvd, Suite 310",
  line2: "San Diego, CA 92101", country: "United States", phone: "+1 (619) 555-0182",
};
export const demoOrderCard = { brand: "Visa", last4: "4242", expires: "09/28" };

export type Notification = { id: string; name: string; sku: string; size: string; backInStock: boolean };
export const notificationsSeed: Notification[] = [
  { id: "n1", name: "BPC-157 5mg", sku: "YPB.212", size: "5mg", backInStock: false },
  { id: "n2", name: "TB-500 10mg", sku: "YPB.215", size: "10mg", backInStock: true },
];

export type SavedCard = { id: string; brand: "VISA" | "MC" | "CARD"; last4: string; holder: string; expiry: string; isDefault: boolean };
// Only brand + last 4 digits are ever kept. Real cards are stored by the payment provider.
export const cardsSeed: SavedCard[] = [
  { id: "c1", brand: "VISA", last4: "4242", holder: "John Doe", expiry: "12/27", isDefault: true },
  { id: "c2", brand: "MC", last4: "5555", holder: "John Doe", expiry: "08/26", isDefault: false },
];

export type PointsEntry = { id: string; text: string; date: string; points: number };
export const pointsHistorySeed: PointsEntry[] = [
  { id: "p1", text: "Order YPB-K4M2NX delivered", date: "2026-04-15", points: 148 },
  { id: "p2", text: "Order YPB-R7T9QZ delivered", date: "2026-03-28", points: 194 },
  { id: "p3", text: "Order YPB-B2W5LP delivered", date: "2026-03-10", points: 148 },
  { id: "p4", text: "Welcome bonus points", date: "2026-02-01", points: 500 },
  { id: "p5", text: "Redeemed for $2.50 discount", date: "2026-03-01", points: -250 },
];

export const rewards: { id: string; title: string; cost: number; icon: LucideIcon }[] = [
  { id: "r5", title: "$5 Off Next Order", cost: 500, icon: Ticket },
  { id: "r10", title: "$10 Off Next Order", cost: 1000, icon: Ticket },
  { id: "rship", title: "Free Shipping", cost: 750, icon: Truck },
  { id: "r25", title: "$25 Off Next Order", cost: 2500, icon: Gift },
];

export const tier = { current: "Researcher", next: "Associate", nextAt: 1000 };

// NOTE: the Figma sidebar and dashboard show "1,240" points, but its own history adds up to 740.
// The balance below is calculated from the history so the numbers always agree.
export const initialPoints = pointsHistorySeed.reduce((sum, e) => sum + e.points, 0);

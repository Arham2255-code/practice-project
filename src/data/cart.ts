import ptImage from "@/assets/products/pt-141.png";
import semaxImage from "@/assets/products/semax.png";
import type { CartItem } from "@/lib/cart";

// Demo cart copied from the Figma file. The real cart will come from the shopping session / backend.
export const demoCart: CartItem[] = [
  { sku: "YPB.229", name: "Semax 10mg", size: "10mg", price: 45.99, qty: 1, image: semaxImage.src },
  { sku: "YPB.274", name: "PT-141 10mg", size: "10mg", price: 52.99, qty: 1, image: ptImage.src },
  { sku: "YPB.281", name: "VIP 10mg", size: "10mg", price: 66.99, qty: 1, image: "/images/products/vip.png" },
];

// Demo coupon check. Real coupons must be validated by the server.
export const demoCoupon = { code: "WELCOME-FPU8Z", percent: 10 };

export const paymentMethods = ["Credit / Debit Card", "Zelle", "Venmo", "Cash App"] as const;
export type PaymentMethod = (typeof paymentMethods)[number];

export const usStates = [
  "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado", "Connecticut", "Delaware", "Florida", "Georgia",
  "Hawaii", "Idaho", "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana", "Maine", "Maryland",
  "Massachusetts", "Michigan", "Minnesota", "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire",
  "New Jersey", "New Mexico", "New York", "North Carolina", "North Dakota", "Ohio", "Oklahoma", "Oregon", "Pennsylvania",
  "Rhode Island", "South Carolina", "South Dakota", "Tennessee", "Texas", "Utah", "Vermont", "Virginia", "Washington",
  "West Virginia", "Wisconsin", "Wyoming",
];

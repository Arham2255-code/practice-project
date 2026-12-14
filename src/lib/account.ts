export type OrderStatus = "processing" | "shipped" | "delivered" | "cancelled";

export type OrderItem = {
  name: string;
  sku: string;
  size: string;
  qty?: number;
  unitPrice?: number;
  coa?: { purity: string; tested: string }; // tested = ISO date
};

export type Order = {
  id: string;
  date: string;          // ISO date
  status: OrderStatus;
  total: number;
  itemCount: number;
  items: OrderItem[];
  breakdown?: { subtotal: number; discount: number; shipping: number; coupon?: string };
  tracking?: string;
  deliveredOn?: string;  // ISO date
  paymentStatus?: string;
  shipTo?: { name: string; line1: string; line2: string; phone: string };
};

/** Fixed locale + UTC so server and browser always print the same text. */
export function fmtDate(iso: string, style: "long" | "short" | "weekday" = "long") {
  const d = new Date(`${iso}T00:00:00Z`);
  const opts: Intl.DateTimeFormatOptions =
    style === "short" ? { month: "short", day: "numeric", year: "numeric" }
    : style === "weekday" ? { weekday: "long", month: "long", day: "numeric", year: "numeric" }
    : { month: "long", day: "numeric", year: "numeric" };
  return d.toLocaleDateString("en-US", { ...opts, timeZone: "UTC" });
}

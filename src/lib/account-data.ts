import type { Prisma } from "@prisma/client";
import { coaRecords } from "@/data/coaRecords";
import type { Order, OrderStatus } from "./account";
import { db } from "./db";

type DbOrder = Prisma.OrderGetPayload<{ include: { items: true } }>;

const coaBySku = new Map(coaRecords.map((r) => [r.ref, r]));

/** "January 3, 2026" -> "2026-01-03" */
const toIso = (display: string) => {
  const d = new Date(`${display} UTC`);
  return Number.isNaN(d.getTime()) ? "" : d.toISOString().slice(0, 10);
};

/** Turns a database order into the shape the account pages already use. */
export function toUiOrder(o: DbOrder): Order {
  const delivered = o.status === "delivered"; // certificates are shown for delivered orders only
  return {
    id: o.number,
    date: o.createdAt.toISOString().slice(0, 10),
    status: o.status as OrderStatus,
    total: o.totalCents / 100,
    itemCount: o.items.reduce((n, i) => n + i.qty, 0),
    deliveredOn: o.deliveredAt?.toISOString().slice(0, 10),
    tracking: o.tracking ?? undefined,
    paymentStatus: o.paymentStatus,
    breakdown: { subtotal: o.subtotalCents / 100, discount: o.discountCents / 100, shipping: o.shippingCents / 100, coupon: o.couponCode ?? undefined },
    shipTo: { name: `${o.firstName} ${o.lastName}`, line1: o.address, line2: `${o.city}, ${o.state} ${o.zip}`, phone: o.phone },
    items: o.items.map((i) => {
      const record = coaBySku.get(i.sku);
      const tested = record ? toIso(record.tested) : "";
      return { name: i.name, sku: i.sku, size: i.size, qty: i.qty, unitPrice: i.unitPriceCents / 100, coa: delivered && record && tested ? { purity: record.purity, tested } : undefined };
    }),
  };
}

export async function getOrders(userId: string): Promise<Order[]> {
  const rows = await db.order.findMany({ where: { userId }, orderBy: { createdAt: "desc" }, include: { items: true } });
  return rows.map(toUiOrder);
}

export async function getOrder(userId: string, number: string): Promise<Order | null> {
  const row = await db.order.findFirst({ where: { userId, number }, include: { items: true } });
  return row ? toUiOrder(row) : null;
}

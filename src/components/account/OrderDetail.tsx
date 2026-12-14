import { ArrowLeft, CircleCheck, CreditCard, FileText, FlaskConical, Headset, MapPin, Phone, RefreshCw, Ticket, Truck } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { money } from "@/lib/cart";
import { fmtDate, type Order } from "@/lib/account";
import { CoaStrip } from "./CoaStrip";
import { PrintButton } from "./PrintButton";
import { StatusBadge } from "./StatusBadge";

const card = "rounded-2xl border border-gray-200 bg-white p-6";
const stepOf = { processing: 1, shipped: 2, delivered: 3, cancelled: 1 } as const;

function Timeline({ order }: { order: Order }) {
  const reached = stepOf[order.status];
  const steps = [
    { label: "Order Placed", icon: FileText, sub: undefined as string | undefined },
    { label: "Shipped", icon: Truck, sub: undefined },
    { label: "Delivered", icon: CircleCheck, sub: order.deliveredOn ? fmtDate(order.deliveredOn, "short").replace(/, \d{4}$/, "") : undefined },
  ];
  return (
    <ol className="relative mt-6 grid grid-cols-3 text-center">
      <span aria-hidden className="absolute left-[16%] right-[16%] top-4 h-0.5 bg-gray-200" />
      <span aria-hidden className="absolute left-[16%] top-4 h-0.5 bg-brand" style={{ width: `${((reached - 1) / 2) * 68}%` }} />
      {steps.map(({ label, icon: Icon, sub }, i) => (
        <li key={label} className="relative">
          <span className={cn("mx-auto grid h-8 w-8 place-items-center rounded-full", i < reached ? "bg-brand text-white" : "bg-gray-200 text-gray-400")}><Icon className="h-3.5 w-3.5" /></span>
          <p className="mt-2 text-xs font-semibold">{label}</p>
          {sub && i < reached && <p className="text-[11px] text-gray-400">{sub}</p>}
        </li>
      ))}
    </ol>
  );
}

export function OrderDetail({ order: o }: { order: Order }) {
  const b = o.breakdown;
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/account/orders" className="flex items-center gap-2 text-[13px] text-gray-500"><ArrowLeft className="h-3.5 w-3.5" />Back to Orders</Link>
        <div className="flex flex-wrap gap-2">
          <PrintButton />
          <Link href="/contact" className="inline-flex h-9 items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 text-xs font-semibold text-gray-600"><Headset className="h-3.5 w-3.5" />Support</Link>
          <Link href="/shop" className="inline-flex h-9 items-center gap-2 rounded-xl bg-brand-dark px-4 text-xs font-semibold text-white"><RefreshCw className="h-3.5 w-3.5" />Reorder</Link>
        </div>
      </div>

      <section className={card}>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="flex items-center gap-3"><span className="font-mono text-xl font-bold">{o.id}</span><StatusBadge status={o.status} /></p>
            <p className="mt-1 text-[13px] text-gray-400">Placed on {fmtDate(o.date, "weekday")}</p>
          </div>
          <div className="text-right">
            <p className="text-[11px] text-gray-400">Order Total</p>
            <p className="font-display text-3xl font-extrabold">{money(o.total)}</p>
            {b?.coupon && <p className="mt-0.5 flex items-center justify-end gap-1.5 text-[11px] text-green-600"><Ticket className="h-3 w-3" />Coupon: <b className="font-mono">{b.coupon}</b></p>}
          </div>
        </div>
        <Timeline order={o} />
      </section>

      <div className="grid gap-4 md:grid-cols-3">
        <section className={card}>
          <h2 className="mb-4 flex items-center gap-3 text-sm font-bold"><span className="grid h-8 w-8 place-items-center rounded-lg bg-ice text-brand"><MapPin className="h-4 w-4" /></span>Shipping Address</h2>
          {o.shipTo && (
            <>
              <p className="text-sm font-bold">{o.shipTo.name}</p>
              <p className="mt-1 text-[13px] leading-snug text-gray-600">{o.shipTo.line1}<br />{o.shipTo.line2}</p>
              {o.shipTo.phone && <p className="mt-2 flex items-center gap-1.5 text-[11px] text-gray-400"><Phone className="h-3 w-3" />{o.shipTo.phone}</p>}
            </>
          )}
        </section>
        <section className={card}>
          <h2 className="mb-4 flex items-center gap-3 text-sm font-bold"><span className="grid h-8 w-8 place-items-center rounded-lg bg-ice text-brand"><CreditCard className="h-4 w-4" /></span>Payment</h2>
          <p className="rounded-xl border border-gray-100 bg-[#fafcfe] p-3.5 text-sm"><b className="capitalize">{o.paymentStatus ?? "unpaid"}</b><span className="block text-[11px] text-gray-400">Our team will contact you about payment.</span></p>
        </section>
        <section className={card}>
          <h2 className="mb-4 flex items-center gap-3 text-sm font-bold"><span className="grid h-8 w-8 place-items-center rounded-lg bg-ice text-brand"><Truck className="h-4 w-4" /></span>Shipping Info</h2>
          <dl className="space-y-1.5 text-[11px] text-gray-400">
            <div className="flex justify-between"><dt>Method</dt><dd className="font-bold text-ink">{b && b.shipping === 0 ? "Free Shipping" : "Standard Shipping"}</dd></div>
            {o.deliveredOn && <div className="flex justify-between"><dt>Delivered</dt><dd className="font-bold text-ink">{fmtDate(o.deliveredOn, "short")}</dd></div>}
          </dl>
          {o.tracking ? (
            <div className="mt-3 rounded-xl border border-line bg-ice p-3">
              <p className="text-[11px] text-gray-400">Tracking #</p>
              <p className="break-all font-mono text-[11px] font-bold">{o.tracking}</p>
            </div>
          ) : <p className="mt-3 text-[11px] text-gray-400">A tracking number will appear here once the order ships.</p>}
        </section>
      </div>

      <section className={card}>
        <h2 className="mb-4 text-sm font-bold">Products &amp; Certificates of Analysis</h2>
        <ul className="space-y-4">
          {o.items.map((it) => (
            <li key={`${it.sku}-${it.size}`} className="overflow-hidden rounded-xl border border-gray-200">
              <div className="flex items-center gap-3 p-4">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-ice text-brand"><FlaskConical className="h-4 w-4" /></span>
                <div className="flex-1"><p className="text-sm font-bold">{it.name}</p><p className="font-mono text-[11px] text-gray-400">{it.sku} • {it.size}{it.qty ? ` • Qty: ${it.qty}` : ""}</p></div>
                {it.unitPrice && it.qty && <div className="text-right"><p className="text-sm font-bold">{money(it.unitPrice * it.qty)}</p><p className="text-[11px] text-gray-400">{money(it.unitPrice)} each</p></div>}
              </div>
              {it.coa && <CoaStrip sku={it.sku} purity={it.coa.purity} tested={it.coa.tested} />}
            </li>
          ))}
        </ul>
      </section>

      {b && (
        <section className={card}>
          <div className="mb-4 flex items-start justify-between"><h2 className="text-sm font-bold">Invoice Summary</h2><p className="text-right text-[11px] text-gray-400">Invoice #<b className="block font-mono text-xs text-ink">INV-{o.id}</b></p></div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[480px] text-left text-sm">
              <thead className="bg-[#f7f9fc] text-xs text-gray-400"><tr><th className="px-4 py-3 font-medium">Product</th><th className="px-4 py-3 font-medium">Qty</th><th className="px-4 py-3 font-medium">Unit Price</th><th className="px-4 py-3 font-medium">Total</th></tr></thead>
              <tbody>
                {o.items.map((it) => (
                  <tr key={`${it.sku}-${it.size}`} className="border-t border-gray-100">
                    <td className="px-4 py-3"><b className="block text-[13px]">{it.name}</b><span className="font-mono text-[11px] text-gray-400">{it.sku} • {it.size}</span></td>
                    <td className="px-4 py-3">{it.qty}</td>
                    <td className="px-4 py-3">{it.unitPrice && money(it.unitPrice)}</td>
                    <td className="px-4 py-3 font-bold">{it.unitPrice && it.qty && money(it.unitPrice * it.qty)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <dl className="ml-auto mt-4 max-w-[300px] space-y-2 text-sm text-gray-500">
            <div className="flex justify-between"><dt>Subtotal</dt><dd>{money(b.subtotal)}</dd></div>
            <div className="flex justify-between"><dt>Shipping</dt><dd>{b.shipping ? money(b.shipping) : "FREE"}</dd></div>
            {b.discount > 0 && <div className="flex justify-between text-green-600"><dt>Discount {b.coupon && <span className="font-mono text-[11px]">{b.coupon}</span>}</dt><dd>-{money(b.discount)}</dd></div>}
            <div className="flex justify-between border-t border-gray-200 pt-2 text-base font-bold text-ink"><dt>Total</dt><dd>{money(o.total)}</dd></div>
          </dl>
        </section>
      )}
    </>
  );
}

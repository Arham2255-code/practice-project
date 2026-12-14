import { CreditCard, Info, Lock, ShieldCheck, Truck } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { money, type Totals } from "@/lib/cart";

type CouponResult = { error?: string; percent?: number };

type Props = {
  totals: Totals;
  onApplyCoupon: (code: string) => Promise<CouponResult>;
  onCheckout: () => void;
};

const trust = [
  { icon: ShieldCheck, text: "Secure" },
  { icon: Lock, text: "Encrypted" },
  { icon: Truck, text: "Fast Ship" },
];

export function OrderSummary({ totals, onApplyCoupon, onCheckout }: Props) {
  const [code, setCode] = useState("");
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  const apply = async () => {
    if (!code.trim() || busy) return;
    setBusy(true);
    const r = await onApplyCoupon(code);
    setBusy(false);
    setMessage(r.error ? { ok: false, text: r.error } : { ok: true, text: `${r.percent}% discount applied.` });
  };

  const row = "flex justify-between text-sm text-gray-600";
  return (
    <aside className="h-fit rounded-3xl border border-line bg-ice p-6">
      <h2 className="mb-5 text-lg font-bold">Order Summary</h2>

      <div className="flex gap-2">
        <input value={code} onChange={(e) => setCode(e.target.value)} aria-label="Coupon code" placeholder="Coupon code" className="h-10 min-w-0 flex-1 rounded-xl border border-gray-200 bg-white px-3.5 text-sm placeholder:text-gray-400" />
        <button type="button" onClick={apply} disabled={busy} className="h-10 rounded-xl bg-navy px-5 text-[13px] font-semibold text-white disabled:opacity-60">{busy ? "..." : "Apply"}</button>
      </div>
      {message && <p role="status" className={`mt-2 text-xs ${message.ok ? "text-green-700" : "text-red-600"}`}>{message.text}</p>}

      <div className="mt-4 space-y-3">
        <p className={row}><span>Subtotal ({totals.itemCount} items)</span><b className="text-ink">{money(totals.subtotal)}</b></p>
        {totals.discount > 0 && <p className={row}><span>Discount</span><b className="text-green-700">-{money(totals.discount)}</b></p>}
        <p className={row}><span>Shipping</span><b className="text-ink">{totals.shipping === 0 ? "FREE" : money(totals.shipping)}</b></p>
        <div>
          <p className="flex justify-between text-[11px] text-gray-400">
            <span>Free shipping on orders over $250</span>
            <span className="font-semibold text-brand">{totals.awayFromFree > 0 ? `${money(totals.awayFromFree)} away` : "Unlocked"}</span>
          </p>
          <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-gray-200"><div className="h-full rounded-full bg-brand" style={{ width: `${totals.freeShippingProgress}%` }} /></div>
        </div>
      </div>

      <div className="my-5 flex items-center justify-between border-t border-line pt-5">
        <span className="font-bold">Total</span>
        <span className="font-display text-2xl font-extrabold">{money(totals.total)}</span>
      </div>

      <Button type="button" onClick={onCheckout} className="h-12 w-full rounded-xl text-sm" icon={<CreditCard className="h-4 w-4" />}>Proceed to Checkout</Button>
      <ul className="mt-4 flex justify-center gap-4 text-[11px] text-gray-500">
        {trust.map(({ icon: Icon, text }) => <li key={text} className="flex items-center gap-1.5"><Icon className="h-3 w-3 text-brand" />{text}</li>)}
      </ul>

      <p className="mt-5 flex gap-2.5 rounded-xl border border-yellow-200 bg-[#fffbe6] p-4 text-xs leading-relaxed text-[#b4540a]">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
        <span>All products are for <b>research use only</b>. Not for human consumption.</span>
      </p>
    </aside>
  );
}

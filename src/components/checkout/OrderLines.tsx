import { money, type CartItem, type Totals } from "@/lib/cart";

/** Itemised list + shipping + total, used on the shipping step and the confirmation. */
export function OrderLines({ items, totals, title = "Order Summary" }: { items: CartItem[]; totals: Totals; title?: string }) {
  return (
    <section className="rounded-xl border border-line bg-ice p-4 text-xs text-gray-600">
      <h3 className="mb-2 text-[13px] font-bold text-ink">{title}</h3>
      <ul className="space-y-1.5">
        {items.map((i) => (
          <li key={i.sku} className="flex justify-between gap-3"><span>{i.name} ({i.size}) × {i.qty}</span><span>{money(i.price * i.qty)}</span></li>
        ))}
        {totals.discount > 0 && <li className="flex justify-between text-green-700"><span>Discount</span><span>-{money(totals.discount)}</span></li>}
        <li className="flex justify-between"><span>Shipping</span><span>{totals.shipping === 0 ? "FREE" : money(totals.shipping)}</span></li>
      </ul>
      <p className="mt-2 flex justify-between border-t border-line pt-2 text-[13px] font-bold text-ink"><span>Total</span><span>{money(totals.total)}</span></p>
    </section>
  );
}

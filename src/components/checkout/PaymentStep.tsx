import { ArrowLeft, Check, CreditCard, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { FormField, inputClass } from "@/components/ui/FormField";
import { paymentMethods, type PaymentMethod } from "@/data/cart";
import { cn } from "@/lib/cn";
import { money } from "@/lib/cart";
import { CardPreview } from "./CardPreview";

type Props = { total: number; onBack: () => void; onPlaceOrder: () => void };

const field = `${inputClass} h-[42px]`;
const groupDigits = (v: string) => v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
const formatExpiry = (v: string) => { const d = v.replace(/\D/g, "").slice(0, 4); return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d; };

/**
 * DESIGN ONLY. The card fields below live in this component's memory and are never sent anywhere.
 * Real card payments must use a payment provider's hosted fields (e.g. Stripe Elements) so card
 * numbers never touch our own server.
 */
export function PaymentStep({ total, onBack, onPlaceOrder }: Props) {
  const [method, setMethod] = useState<PaymentMethod>("Credit / Debit Card");
  const [card, setCard] = useState({ number: "", name: "", expiry: "", cvv: "" });
  const isCard = method === "Credit / Debit Card";

  return (
    <form onSubmit={(e) => { e.preventDefault(); onPlaceOrder(); }} className="space-y-5 p-6">
      <button type="button" onClick={onBack} className="flex items-center gap-2 text-[13px] text-gray-400"><ArrowLeft className="h-3.5 w-3.5" />Back to Shipping</button>

      <div>
        <h3 className="mb-3 text-sm font-bold">Choose Payment Method</h3>
        <div role="radiogroup" className="grid gap-3 sm:grid-cols-2">
          {paymentMethods.map((m) => {
            const selected = m === method;
            return (
              <button key={m} type="button" role="radio" aria-checked={selected} onClick={() => setMethod(m)}
                className={cn("flex h-12 items-center justify-between rounded-xl border-2 px-4 text-[13px] font-semibold", selected ? "border-brand bg-ice text-ink" : "border-gray-200 bg-white text-gray-600")}>
                <span className="flex items-center gap-3">{m === "Credit / Debit Card" && <CreditCard className="h-4 w-4" />}{m}</span>
                {selected && <span className="grid h-4 w-4 place-items-center rounded-full bg-brand text-white"><Check className="h-2.5 w-2.5" strokeWidth={3} /></span>}
              </button>
            );
          })}
        </div>
      </div>

      {isCard ? (
        <>
          <CardPreview number={card.number} name={card.name} expiry={card.expiry} />
          <FormField label="Card Number" htmlFor="cc-number" required>
            <input id="cc-number" required inputMode="numeric" autoComplete="cc-number" placeholder="1234 5678 9012 3456" value={card.number} onChange={(e) => setCard({ ...card, number: groupDigits(e.target.value) })} className={field} />
          </FormField>
          <FormField label="Name on Card" htmlFor="cc-name" required>
            <input id="cc-name" required autoComplete="cc-name" placeholder="JOHN DOE" value={card.name} onChange={(e) => setCard({ ...card, name: e.target.value })} className={`${field} uppercase`} />
          </FormField>
          <div className="grid grid-cols-2 gap-3.5">
            <FormField label="Expiry Date" htmlFor="cc-exp" required>
              <input id="cc-exp" required inputMode="numeric" autoComplete="cc-exp" placeholder="MM/YY" value={card.expiry} onChange={(e) => setCard({ ...card, expiry: formatExpiry(e.target.value) })} className={field} />
            </FormField>
            <FormField label="CVV" htmlFor="cc-csc" required>
              <input id="cc-csc" required type="password" inputMode="numeric" autoComplete="cc-csc" maxLength={4} placeholder="•••" value={card.cvv} onChange={(e) => setCard({ ...card, cvv: e.target.value.replace(/\D/g, "") })} className={field} />
            </FormField>
          </div>
          <p className="flex items-center gap-2 rounded-xl bg-[#f7f8fa] px-4 py-3 text-xs text-gray-500"><ShieldCheck className="h-3.5 w-3.5 shrink-0 text-brand" />Your payment info is encrypted with 256-bit SSL. We never store card details.</p>
        </>
      ) : (
        // The Figma file only designs the card form. What a customer sees for the other methods must come from the client.
        <p className="rounded-xl border border-line bg-ice p-4 text-sm text-[#586578]">Payment details for {method} will be shown here once the payment process is confirmed with the client.</p>
      )}

      <p className="flex items-center justify-between rounded-xl border border-line bg-ice px-4 py-3.5 text-sm font-bold"><span>Total to charge</span><span>{money(total)}</span></p>
      <Button type="submit" className="h-12 w-full rounded-xl text-sm">Place Order</Button>
    </form>
  );
}

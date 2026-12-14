"use client";
import { Check, CreditCard, Plus, ShieldCheck, Trash2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { FormField, inputClass } from "@/components/ui/FormField";
import { cardsSeed, type SavedCard } from "@/data/account";
import { cn } from "@/lib/cn";
import { AccountPanel } from "./AccountPanel";

const field = `${inputClass} h-[42px] bg-white`;
const groupDigits = (v: string) => v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
const formatExpiry = (v: string) => { const d = v.replace(/\D/g, "").slice(0, 4); return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d; };
const brandOf = (digits: string): SavedCard["brand"] => (digits.startsWith("4") ? "VISA" : /^5[1-5]/.test(digits) ? "MC" : "CARD");

/**
 * DESIGN ONLY. When a card is "saved" here, only the brand and the last 4 digits are kept;
 * the full number and the CVV are thrown away. Real cards must be stored by a payment provider.
 */
export function PaymentCards() {
  const [cards, setCards] = useState<SavedCard[]>(cardsSeed);
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ number: "", name: "", expiry: "", cvv: "" });

  const reset = () => { setForm({ number: "", name: "", expiry: "", cvv: "" }); setAdding(false); };
  const save = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = form.number.replace(/\s/g, "");
    setCards((list) => [...list, { id: `c-${Date.now()}`, brand: brandOf(digits), last4: digits.slice(-4), holder: form.name, expiry: form.expiry, isDefault: list.length === 0 }]);
    reset();
  };
  const makeDefault = (id: string) => setCards((list) => list.map((c) => ({ ...c, isDefault: c.id === id })));
  const remove = (id: string) => setCards((list) => { const next = list.filter((c) => c.id !== id); return next.length && !next.some((c) => c.isDefault) ? next.map((c, i) => ({ ...c, isDefault: i === 0 })) : next; });

  return (
    <AccountPanel
      title="Payment Methods" subtitle="Manage your saved payment cards"
      action={<Button type="button" onClick={() => setAdding(true)} className="h-10 rounded-xl px-5 text-[13px]" icon={<Plus className="h-3.5 w-3.5" />}>Add Card</Button>}
    >
      {adding && (
        <form onSubmit={save} className="mb-6 space-y-3.5 rounded-2xl border border-line bg-ice p-5">
          <h2 className="text-sm font-bold">Add New Card</h2>
          <FormField label="Card Number" htmlFor="new-number" required><input id="new-number" required inputMode="numeric" autoComplete="cc-number" placeholder="1234 5678 9012 3456" value={form.number} onChange={(e) => setForm({ ...form, number: groupDigits(e.target.value) })} className={field} /></FormField>
          <FormField label="Name on Card" htmlFor="new-name" required><input id="new-name" required autoComplete="cc-name" placeholder="JOHN DOE" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={`${field} uppercase`} /></FormField>
          <div className="grid gap-3.5 sm:grid-cols-2">
            <FormField label="Expiry" htmlFor="new-exp" required><input id="new-exp" required inputMode="numeric" autoComplete="cc-exp" placeholder="MM/YY" value={form.expiry} onChange={(e) => setForm({ ...form, expiry: formatExpiry(e.target.value) })} className={field} /></FormField>
            <FormField label="CVV" htmlFor="new-cvv" required><input id="new-cvv" required type="password" inputMode="numeric" autoComplete="cc-csc" maxLength={4} placeholder="•••" value={form.cvv} onChange={(e) => setForm({ ...form, cvv: e.target.value.replace(/\D/g, "") })} className={field} /></FormField>
          </div>
          <div className="flex gap-3">
            <Button type="submit" className="h-10 rounded-xl px-5 text-[13px]">Save Card</Button>
            <button type="button" onClick={reset} className="h-10 rounded-xl border border-gray-200 bg-white px-5 text-[13px] font-semibold text-gray-500">Cancel</button>
          </div>
        </form>
      )}

      {cards.length === 0 && <p className="text-center text-sm text-mute">No saved cards.</p>}
      <ul className="space-y-4">
        {cards.map((c) => (
          <li key={c.id} className="overflow-hidden rounded-2xl border border-gray-200">
            <div className={cn("p-5 text-white", c.brand === "MC" ? "bg-gradient-to-r from-[#2a1450] to-[#6a0f8e]" : "bg-navy")}>
              <div className="flex items-center justify-between">
                <span className="block h-7 w-9 rounded-md bg-yellow-400" aria-hidden />
                <span className="text-xs font-bold tracking-widest text-white/70">{c.brand}</span>
              </div>
              <p className="mt-5 font-mono text-base tracking-[0.2em]">•••• •••• •••• {c.last4}</p>
              <div className="mt-4 flex items-end justify-between text-[11px]">
                <div><p className="text-white/60">Card Holder</p><p className="mt-0.5 text-[13px] font-semibold">{c.holder}</p></div>
                <div className="text-right"><p className="text-white/60">Expires</p><p className="mt-0.5 text-[13px] font-semibold">{c.expiry}</p></div>
              </div>
            </div>
            <div className="flex items-center justify-between bg-[#f7f8fa] px-4 py-2.5 text-xs">
              {c.isDefault
                ? <span className="flex items-center gap-1.5 font-semibold text-brand"><Check className="h-3 w-3" strokeWidth={3} />Default card</span>
                : <button type="button" onClick={() => makeDefault(c.id)} className="text-gray-500">Set as default</button>}
              <button type="button" onClick={() => remove(c.id)} className="flex items-center gap-1.5 text-red-500"><Trash2 className="h-3 w-3" />Remove</button>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-5 flex items-center gap-2 text-[11px] text-gray-400"><ShieldCheck className="h-3 w-3 text-brand" /><CreditCard className="hidden" />Card details are encrypted and stored securely. We never store your full card number.</p>
    </AccountPanel>
  );
}

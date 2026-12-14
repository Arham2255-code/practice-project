import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FormField, inputClass } from "@/components/ui/FormField";
import { usStates } from "@/data/cart";
import type { CartItem, Totals } from "@/lib/cart";
import { OrderLines } from "./OrderLines";

export type ShippingInfo = { firstName: string; lastName: string; email: string; phone: string; address: string; city: string; state: string; zip: string };
export const emptyShipping: ShippingInfo = { firstName: "", lastName: "", email: "", phone: "", address: "", city: "", state: "", zip: "" };

type Props = { value: ShippingInfo; onChange: (v: ShippingInfo) => void; onNext: () => void; items: CartItem[]; totals: Totals };

const field = `${inputClass} h-[42px]`;

export function ShippingStep({ value, onChange, onNext, items, totals }: Props) {
  const bind = (k: keyof ShippingInfo) => ({ value: value[k], onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => onChange({ ...value, [k]: e.target.value }) });
  return (
    <form onSubmit={(e) => { e.preventDefault(); onNext(); }} className="space-y-3.5 p-6">
      <h3 className="text-sm font-bold">Shipping Information</h3>
      <div className="grid gap-3.5 sm:grid-cols-2">
        <FormField label="First Name" htmlFor="firstName" required><input id="firstName" required autoComplete="given-name" className={field} {...bind("firstName")} /></FormField>
        <FormField label="Last Name" htmlFor="lastName" required><input id="lastName" required autoComplete="family-name" className={field} {...bind("lastName")} /></FormField>
        <FormField label="Email" htmlFor="ship-email" required><input id="ship-email" type="email" required autoComplete="email" className={field} {...bind("email")} /></FormField>
        <FormField label="Phone (optional)" htmlFor="phone"><input id="phone" type="tel" autoComplete="tel" className={field} {...bind("phone")} /></FormField>
      </div>
      <FormField label="Street Address" htmlFor="address" required><input id="address" required autoComplete="street-address" className={field} {...bind("address")} /></FormField>
      <div className="grid gap-3.5 sm:grid-cols-3">
        <FormField label="City" htmlFor="city" required><input id="city" required autoComplete="address-level2" className={field} {...bind("city")} /></FormField>
        <FormField label="State" htmlFor="state" required>
          <select id="state" required autoComplete="address-level1" className={field} {...bind("state")}>
            <option value="" disabled>State</option>
            {usStates.map((s) => <option key={s}>{s}</option>)}
          </select>
        </FormField>
        <FormField label="ZIP Code" htmlFor="zip" required><input id="zip" required inputMode="numeric" autoComplete="postal-code" className={field} {...bind("zip")} /></FormField>
      </div>
      <OrderLines items={items} totals={totals} />
      <Button type="submit" className="h-12 w-full rounded-xl text-sm">Continue to Payment <ArrowRight className="h-4 w-4" /></Button>
    </form>
  );
}

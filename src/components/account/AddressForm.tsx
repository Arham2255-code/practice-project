"use client";
import { Save } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { FormField, inputClass } from "@/components/ui/FormField";
import { usStates } from "@/data/cart";
import { requestJson } from "@/lib/http";
import { AccountPanel } from "./AccountPanel";

const field = `${inputClass} h-[42px]`;
type Initial = { street: string; city: string; state: string; zip: string; country: string };

export function AddressForm({ initial }: { initial?: Initial }) {
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  const save = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy) return;
    const f = new FormData(e.currentTarget);
    setBusy(true); setStatus(null);
    const r = await requestJson("PUT", "/api/account/address", { street: f.get("street"), city: f.get("city"), state: f.get("state"), zip: f.get("zip"), country: f.get("country") });
    setBusy(false);
    setStatus(r.ok ? { ok: true, text: "Address saved." } : { ok: false, text: r.data.error ?? "Could not save the address." });
  };

  return (
    <AccountPanel title="Addresses" subtitle="Your saved shipping address">
      <form onSubmit={save} onChange={() => setStatus(null)} className="space-y-4">
        <FormField label="Street Address" htmlFor="street"><input id="street" name="street" required defaultValue={initial?.street} autoComplete="street-address" placeholder="123 Research Blvd, Suite 400" className={field} /></FormField>
        <div className="grid gap-4 sm:grid-cols-3">
          <FormField label="City" htmlFor="city"><input id="city" name="city" required defaultValue={initial?.city} autoComplete="address-level2" placeholder="New York" className={field} /></FormField>
          <FormField label="State" htmlFor="state"><select id="state" name="state" required defaultValue={initial?.state ?? ""} className={field}><option value="" disabled>State</option>{usStates.map((s) => <option key={s}>{s}</option>)}</select></FormField>
          <FormField label="ZIP Code" htmlFor="zip"><input id="zip" name="zip" required defaultValue={initial?.zip} inputMode="numeric" autoComplete="postal-code" placeholder="10001" className={field} /></FormField>
        </div>
        <FormField label="Country" htmlFor="country"><select id="country" name="country" defaultValue={initial?.country ?? "United States"} className={field}><option>United States</option></select></FormField>
        <div className="flex items-center gap-4">
          <Button type="submit" disabled={busy} className="h-11 rounded-xl px-6 text-[13px] disabled:opacity-60" icon={<Save className="h-3.5 w-3.5" />}>{busy ? "Saving..." : "Save Address"}</Button>
          {status && <p role="status" className={`text-xs ${status.ok ? "text-green-700" : "text-red-600"}`}>{status.text}</p>}
        </div>
      </form>
    </AccountPanel>
  );
}

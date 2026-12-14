"use client";
import { CircleCheck, CircleX, Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { coaRecords, type CoaRecord } from "@/data/coaRecords";

/** "ypb-282", "YPB 282" and "ypb.282" all mean YPB.282. */
const normalise = (v: string) => v.trim().toUpperCase().replace(/^YPB[\s\-_.]*/, "YPB.");

export function CoaVerifier() {
  const [input, setInput] = useState("");
  const [state, setState] = useState<{ record: CoaRecord } | { missing: string } | null>(null);

  const check = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = normalise(input);
    const record = coaRecords.find((r) => r.ref === ref);
    setState(record ? { record } : { missing: input.trim() });
  };

  return (
    <div className="mx-auto w-full max-w-[560px]">
      <form onSubmit={check} className="rounded-2xl border border-line bg-ice p-6">
        <label htmlFor="coa-ref" className="mb-2 block text-[13px] font-semibold">Product reference</label>
        <div className="flex gap-3">
          <input id="coa-ref" value={input} onChange={(e) => setInput(e.target.value)} required placeholder="e.g. YPB.282" className="h-11 min-w-0 flex-1 rounded-xl border border-line bg-white px-4 text-sm placeholder:text-gray-400" />
          <Button type="submit" className="h-11 rounded-xl px-5 text-[13px]" icon={<Search className="h-3.5 w-3.5" />}>Verify</Button>
        </div>
        <p className="mt-2 text-xs text-gray-400">You can find the reference on your vial label and in your order.</p>
      </form>

      <div aria-live="polite" className="mt-6">
        {state && "record" in state && (
          <section className="rounded-2xl border border-green-200 bg-green-50 p-6">
            <p className="flex items-center gap-2 text-sm font-bold text-green-700"><CircleCheck className="h-4 w-4" />A certificate for this reference is on file</p>
            <dl className="mt-4 space-y-2 text-sm">
              {([["Product", state.record.name], ["Reference", state.record.ref], ["Category", state.record.category], ["Purity", state.record.purity], ["Assay", state.record.assay], ["Tested", state.record.tested]] as const).map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4"><dt className="text-gray-500">{k}</dt><dd className="font-semibold">{v}</dd></div>
              ))}
            </dl>
            <Link href={`/coas?sku=${state.record.ref}`} className="mt-5 inline-block text-sm font-semibold text-brand">Open in COA Library →</Link>
          </section>
        )}
        {state && "missing" in state && (
          <section className="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
            <p className="flex items-center gap-2 font-bold"><CircleX className="h-4 w-4" />No certificate found for “{state.missing}”</p>
            <p className="mt-2">Check the reference and try again, or <Link href="/contact" className="font-semibold underline">contact support</Link>.</p>
          </section>
        )}
      </div>
    </div>
  );
}

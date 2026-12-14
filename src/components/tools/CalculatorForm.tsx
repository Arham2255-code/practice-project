"use client";
import { Calculator } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { FormField, inputClass } from "@/components/ui/FormField";
import { calculatorContent, calculatorFields } from "@/data/calculator";
import { calculate, type CalcResult } from "@/lib/calculator";

export function CalculatorForm() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [result, setResult] = useState<CalcResult | null>(null);
  const [message, setMessage] = useState("");

  const run = (e: React.FormEvent) => {
    e.preventDefault();
    const r = calculate(values);
    setResult(r);
    setMessage(r ? "" : "No result: the calculation has not been set up yet or some values are missing.");
  };
  const reset = () => { setValues({}); setResult(null); setMessage(""); };

  return (
    <section className="h-fit rounded-2xl border border-sky-200 bg-[#f0f6fd] p-8">
      <h2 className="mb-6 text-xl font-bold">{calculatorContent.panelTitle}</h2>
      {calculatorFields.length === 0 ? (
        <p className="rounded-xl border border-dashed border-line bg-white p-6 text-center text-sm text-mute">The calculator fields will appear here once the client provides them (src/data/calculator.ts).</p>
      ) : (
        <form onSubmit={run} className="space-y-5">
          {calculatorFields.map((f) => (
            <FormField key={f.id} label={f.label} htmlFor={f.id}>
              <input id={f.id} inputMode="decimal" value={values[f.id] ?? ""} onChange={(e) => setValues({ ...values, [f.id]: e.target.value })} placeholder={f.placeholder} className={`${inputClass} h-[46px]`} />
              {f.hint && <p className="mt-1.5 text-xs text-gray-400">{f.hint}</p>}
            </FormField>
          ))}
          <div className="flex gap-3">
            <Button type="submit" className="h-11 flex-1 rounded-xl text-[13px]" icon={<Calculator className="h-3.5 w-3.5" />}>Calculate</Button>
            <button type="button" onClick={reset} className="h-11 rounded-xl border border-gray-200 bg-white px-6 text-[13px] font-semibold text-gray-500">Reset</button>
          </div>
          {message && <p role="status" className="text-xs text-mute">{message}</p>}
          {result && (
            <dl className="space-y-2 rounded-xl border border-line bg-white p-4" aria-live="polite">
              {result.map((r) => <div key={r.label} className="flex justify-between text-sm"><dt className="text-gray-500">{r.label}</dt><dd className="font-bold">{r.value}</dd></div>)}
            </dl>
          )}
        </form>
      )}
    </section>
  );
}

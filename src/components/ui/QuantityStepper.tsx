"use client";
import { Minus, Plus } from "lucide-react";

type Props = { value: number; onChange: (value: number) => void; min?: number; max?: number };

/** "- 1 +" control. Used on the product page, and later in the cart. */
export function QuantityStepper({ value, onChange, min = 1, max = 99 }: Props) {
  const btn = "grid h-full w-10 place-items-center disabled:text-gray-300";
  return (
    <div className="inline-flex h-[42px] w-[128px] items-center justify-between rounded-xl border border-gray-200 bg-white" role="group" aria-label="Quantity">
      <button type="button" className={btn} disabled={value <= min} onClick={() => onChange(value - 1)} aria-label="Decrease quantity">
        <Minus className="h-3.5 w-3.5" />
      </button>
      <span className="text-sm font-medium" aria-live="polite">{value}</span>
      <button type="button" className={btn} disabled={value >= max} onClick={() => onChange(value + 1)} aria-label="Increase quantity">
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
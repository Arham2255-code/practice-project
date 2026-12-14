import { Check } from "lucide-react";
import { cn } from "@/lib/cn";

const steps = ["Shipping", "Payment", "Done"];

export function CheckoutStepper({ current }: { current: 1 | 2 | 3 }) {
  return (
    <ol className="flex items-center gap-3 text-xs">
      {steps.map((label, i) => {
        const n = i + 1;
        const done = n < current;
        const active = n === current;
        return (
          <li key={label} className="flex items-center gap-3">
            <span className="flex items-center gap-2">
              <span className={cn("grid h-6 w-6 place-items-center rounded-full border-2 text-[11px] font-bold", done ? "border-brand bg-brand text-white" : active ? "border-brand text-brand" : "border-gray-200 text-gray-300")}>
                {done ? <Check className="h-3 w-3" strokeWidth={3} /> : n}
              </span>
              <span className={active || done ? "font-semibold text-ink" : "text-gray-300"}>{label}</span>
            </span>
            {n < steps.length && <span aria-hidden className={cn("h-px w-9", done ? "bg-brand" : "bg-gray-200")} />}
          </li>
        );
      })}
    </ol>
  );
}

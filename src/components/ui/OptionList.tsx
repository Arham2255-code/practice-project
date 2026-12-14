import { cn } from "@/lib/cn";

type Props = { label: string; options: readonly string[]; value: string; onChange: (value: string) => void };

/** Vertical list where exactly one option is highlighted. */
export function OptionList({ label, options, value, onChange }: Props) {
  return (
    <div role="radiogroup" aria-label={label} className="grid gap-1">
      {options.map((o) => (
        <button
          key={o}
          role="radio"
          aria-checked={o === value}
          onClick={() => onChange(o)}
          className={cn("h-[35px] rounded-lg px-3 text-left text-sm", o === value ? "bg-brand-dark font-medium text-white" : "text-gray-600 hover:bg-gray-50")}
        >
          {o}
        </button>
      ))}
    </div>
  );
}
import { cn } from "@/lib/cn";

/** Shared look for text inputs, selects and textareas. */
export const inputClass =
  "w-full rounded-xl border border-gray-200 bg-white px-4 text-sm placeholder:text-gray-400 focus:border-brand focus:outline-none";

type Props = { label: string; htmlFor: string; required?: boolean; className?: string; children: React.ReactNode };

/** Label + control wrapper used by every form. */
export function FormField({ label, htmlFor, required, className, children }: Props) {
  return (
    <div className={cn(className)}>
      <label htmlFor={htmlFor} className="mb-2 block text-[13px] font-semibold text-ink">
        {label}{required && " *"}
      </label>
      {children}
    </div>
  );
}

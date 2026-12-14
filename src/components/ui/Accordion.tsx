import { Minus, Plus } from "lucide-react";

export type AccordionItem = { id: string; question: string; answer: string };

/** Open/close list built on the native <details> element (no JavaScript needed). */
export function Accordion({ items }: { items: AccordionItem[] }) {
  return (
    <div className="space-y-2">
      {items.map((it) => (
        <details key={it.id} className="group rounded-xl border border-gray-200 bg-white open:shadow-sm">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-3.5 text-[14.5px] font-semibold text-ink [&::-webkit-details-marker]:hidden">
            {it.question}
            <Plus className="h-4 w-4 shrink-0 group-open:hidden" />
            <Minus className="hidden h-4 w-4 shrink-0 group-open:block" />
          </summary>
          <p className="px-5 pb-4 text-sm leading-relaxed text-mute">{it.answer}</p>
        </details>
      ))}
    </div>
  );
}

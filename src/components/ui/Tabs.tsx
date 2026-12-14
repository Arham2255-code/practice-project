"use client";
import { cn } from "@/lib/cn";

export type TabItem = { id: string; label: string };

type Props = { items: TabItem[]; active: string; onChange: (id: string) => void };

/** Tab buttons with an underline on the active one. The content is shown by the parent. */
export function Tabs({ items, active, onChange }: Props) {
  return (
    <div role="tablist" className="flex gap-2 border-b border-gray-200">
      {items.map((t) => {
        const selected = t.id === active;
        return (
          <button
            key={t.id}
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(t.id)}
            className={cn(
              "-mb-px border-b-2 px-6 py-3.5 text-sm font-medium",
              selected ? "border-brand text-brand" : "border-transparent text-gray-500 hover:text-ink",
            )}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}
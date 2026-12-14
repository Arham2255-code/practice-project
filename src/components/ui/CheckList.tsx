import { Check } from "lucide-react";

export function CheckList({ items }: { items: readonly string[] }) {
  return (
    <ul className="grid gap-[11px]">
      {items.map((t) => (
        <li key={t} className="flex items-center gap-3 text-[14.5px] text-gray-700">
          <span className="grid h-[18px] w-[18px] place-items-center rounded-full bg-line text-brand"><Check className="h-[11px] w-[11px]" strokeWidth={3} /></span>
          {t}
        </li>
      ))}
    </ul>
  );
}
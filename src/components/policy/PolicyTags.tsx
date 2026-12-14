import type { PolicyTag } from "@/data/policies/types";

export function PolicyTags({ tags }: { tags: PolicyTag[] }) {
  return (
    <ul className="flex flex-wrap gap-2.5">
      {tags.map(({ icon: Icon, label }) => (
        <li key={label} className="flex items-center gap-2 rounded-full bg-ice px-3.5 py-2 text-xs font-semibold text-brand"><Icon className="h-3 w-3" />{label}</li>
      ))}
    </ul>
  );
}

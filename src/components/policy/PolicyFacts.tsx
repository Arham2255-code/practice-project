import type { PolicyFact } from "@/data/policies/types";

/** Row of small "key fact" cards (e.g. claim window, refund time). */
export function PolicyFacts({ facts }: { facts: PolicyFact[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {facts.map(({ icon: Icon, label, value }) => (
        <div key={label} className="rounded-2xl border border-line bg-ice px-4 py-5 text-center">
          <span className="mx-auto mb-3 grid h-9 w-9 place-items-center rounded-lg bg-brand text-white"><Icon className="h-4 w-4" /></span>
          <p className="text-xs text-gray-400">{label}</p>
          <p className="mt-0.5 break-words text-[13px] font-bold">{value}</p>
        </div>
      ))}
    </div>
  );
}

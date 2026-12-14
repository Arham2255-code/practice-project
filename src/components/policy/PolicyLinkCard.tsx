import Link from "next/link";
import type { PolicyContent } from "@/data/policies/types";

export function PolicyLinkCard({ card }: { card: NonNullable<PolicyContent["linkCard"]> }) {
  return (
    <section className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-line bg-ice p-6 sm:flex-row sm:items-center">
      <div>
        <h2 className="text-base font-bold">{card.title}</h2>
        <p className="mt-1 max-w-[460px] text-sm text-[#586578]">{card.text}</p>
      </div>
      <Link href={card.href} className="inline-flex h-11 shrink-0 items-center rounded-xl bg-brand-dark px-6 text-[13px] font-semibold text-white">{card.label}</Link>
    </section>
  );
}

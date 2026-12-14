import type { LucideIcon } from "lucide-react";

type Props = { icon: LucideIcon; title: string; subtitle?: string; children?: React.ReactNode };

/** Blue banner with an icon box on top (COA library, calculator). `children` goes under the text. */
export function IconHero({ icon: Icon, title, subtitle, children }: Props) {
  return (
    <section className="bg-brand px-6 py-12 text-center text-white">
      <span className="mx-auto mb-5 grid h-12 w-12 place-items-center rounded-xl bg-white/20"><Icon className="h-6 w-6" /></span>
      <h1 className="text-4xl font-bold tracking-tight">{title}</h1>
      {subtitle && <p className="mx-auto mt-4 max-w-[560px] text-[17px] leading-relaxed text-white/85">{subtitle}</p>}
      {children}
    </section>
  );
}

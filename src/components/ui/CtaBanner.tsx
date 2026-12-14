import Link from "next/link";

type Cta = { label: string; href: string };
type Props = { title: string; text: string; primary: Cta; secondary: Cta };

/** Full-width blue call-to-action strip. */
export function CtaBanner({ title, text, primary, secondary }: Props) {
  return (
    <section className="bg-brand px-6 py-16 text-center text-white">
      <h2 className="text-[32px] font-bold tracking-tight">{title}</h2>
      <p className="mx-auto mt-4 max-w-[640px] text-base text-white/85">{text}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href={primary.href} className="inline-flex h-12 items-center rounded-xl bg-white px-6 text-sm font-bold text-brand-dark">{primary.label}</Link>
        <Link href={secondary.href} className="inline-flex h-12 items-center rounded-xl border border-white/40 bg-white/10 px-6 text-sm font-bold">{secondary.label}</Link>
      </div>
    </section>
  );
}

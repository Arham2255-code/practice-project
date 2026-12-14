import { ArrowDown, FlaskConical, ShieldCheck, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Pill } from "@/components/ui/Pill";
import { PromoStrip } from "@/components/layout/PromoStrip";
import { heroStats } from "@/data/home";

export function Hero() {
  return (
    <section
      className="relative min-h-[760px] overflow-hidden text-white lg:h-[898px]"
      style={{ backgroundImage: "linear-gradient(rgba(2,12,34,.55),rgba(2,12,34,.1) 45%,rgba(2,10,30,.35)),url(/images/hero.jpg)", backgroundSize: "cover", backgroundPosition: "center" }}
    >
      <PromoStrip />
      <div className="absolute inset-x-6 top-[150px] lg:inset-x-20 lg:top-[229px]">
        <Pill className="h-[34px] border border-white/20 bg-white/[0.07] px-[17px] font-display text-[13px] font-semibold tracking-wide text-slate-200">
          <ShieldCheck className="h-3 w-3 opacity-60" />Trusted Source • Third-Party Tested • COA Verified
        </Pill>
        <h1 className="mt-[42px] text-4xl font-extrabold leading-[1.1] tracking-[-0.025em] sm:text-5xl lg:text-[70px]">
          Precision Peptides <span className="whitespace-nowrap text-[#1f4f8a]">Built for Science.</span>
        </h1>
        <p className="mt-10 max-w-[520px] text-[19px] leading-relaxed text-white/85 lg:mt-[68px]">
          Unmatched purity, rigorously tested for your safety and results. Fast U.S. delivery to power your research without delay.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button href="/register" size="lg" icon={<UserPlus className="h-4 w-4" />}>Register for Access</Button>
          <Button href="/shop" size="lg" variant="glass" icon={<FlaskConical className="h-4 w-4" />}>Browse Catalog</Button>
        </div>
        <dl className="mt-[54px] flex flex-wrap gap-y-4">
          {heroStats.map((s) => (
            <div key={s.label} className="mr-10 border-white/25 pr-10 text-[13px] text-white/55 [&:not(:last-child)]:border-r">
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-[26px] font-bold leading-tight text-brand-dark">{s.value}</dd>
              <span aria-hidden>{s.label}</span>
            </div>
          ))}
        </dl>
      </div>
      <ArrowDown className="absolute bottom-4 left-1/2 h-4 w-4 -translate-x-1/2 text-[#9aa6b6]" />
    </section>
  );
}
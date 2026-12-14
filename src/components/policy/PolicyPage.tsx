import { ArrowLeft, CircleHelp, Info, MessageSquare } from "lucide-react";
import Link from "next/link";
import { CenteredHero } from "@/components/layout/CenteredHero";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { TopBar } from "@/components/layout/TopBar";
import type { PolicyContent, PolicyLink } from "@/data/policies/types";
import { PolicyContactCard } from "./PolicyContactCard";
import { PolicyFacts } from "./PolicyFacts";
import { PolicyLinkCard } from "./PolicyLinkCard";
import { PolicyNotice } from "./PolicyNotice";
import { PolicyTags } from "./PolicyTags";

const defaultLinks: PolicyLink[] = [
  { icon: ArrowLeft, label: "Back to Home", href: "/" },
  { icon: CircleHelp, label: "View FAQ", href: "/faq" },
  { icon: MessageSquare, label: "Contact Support", href: "/contact" },
];

type Props = { content: PolicyContent; top?: React.ReactNode };

/** One template for every legal page. Optional blocks appear only when the content has them. */
export function PolicyPage({ content: c, top }: Props) {
  const IntroIcon = c.intro?.icon ?? Info;
  return (
    <>
      <TopBar />
      <Header cartCount={3} />
      <CenteredHero badge={c.badge} badgeIcon={c.badgeIcon} title={c.title} subtitle={c.subtitle} image={c.heroImage} />

      <main className="mx-auto max-w-[768px] space-y-6 px-6 py-14">
        {top}
        {c.facts && <PolicyFacts facts={c.facts} />}
        {c.intro && (
          <section className="flex gap-4 rounded-xl border border-line bg-ice p-6">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand text-white"><IntroIcon className="h-[18px] w-[18px]" /></span>
            <div>
              <h2 className="text-base font-bold">{c.intro.title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#586578]">{c.intro.body}</p>
            </div>
          </section>
        )}
        {c.notice && <PolicyNotice notice={c.notice} />}
        {c.tags && <PolicyTags tags={c.tags} />}

        <ol className="space-y-6">
          {c.sections.map((s, i) => (
            <li key={s.title} className="flex gap-4 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand font-display text-[13px] font-bold text-white">{i + 1}</span>
              <div>
                <h2 className="text-base font-bold">{s.title}</h2>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-mute">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>

        {c.linkCard && <PolicyLinkCard card={c.linkCard} />}
        <PolicyContactCard title={c.contact.title} text={c.contact.text} email={c.contact.email} />

        <nav aria-label="Related" className="flex flex-wrap justify-center gap-x-8 gap-y-3 border-t border-gray-200 pt-8 text-[13px] text-gray-500">
          {(c.bottomLinks ?? defaultLinks).map(({ icon: Icon, label, href }) => (
            <Link key={label} href={href} className="flex items-center gap-2"><Icon className="h-3.5 w-3.5" />{label}</Link>
          ))}
        </nav>
      </main>
      <Footer />
    </>
  );
}

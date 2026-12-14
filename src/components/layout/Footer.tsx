import { Instagram, Linkedin, ShieldCheck, TestTube, FileText, Twitter } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { complianceLinks, quickLinks, type FooterLink } from "@/data/footerLinks";
import { siteConfig } from "@/data/site";
import { NewsletterForm } from "./NewsletterForm";

const { footer } = siteConfig;
const badgeIcons = [ShieldCheck, TestTube, FileText];

function LinkColumn({ title, items }: { title: string; items: FooterLink[] }) {
  return (
    <div>
      <h4 className="mb-[22px] text-sm font-semibold text-ice">{title}</h4>
      <ul>
        {items.map((l) => (
          <li key={l.label} className="pb-[11px] text-sm text-[#bdc9da]">
            <Link href={l.href} className="hover:text-white">{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-navy pt-16 text-[#c5d0df]">
      <Container className="max-w-[1216px]">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-[15px] font-bold tracking-[0.14em] text-white">Aminomax<span className="text-sky-500">Pro</span></p>
            <p className="my-[18px] text-sm leading-[1.65] text-[#bdc9da]">{footer.blurb}</p>
            <div className="flex gap-3">
              {[Twitter, Linkedin, Instagram].map((I, i) => <span key={i} className="grid h-8 w-8 place-items-center rounded-lg bg-[#1d3b5d]"><I className="h-3.5 w-3.5" /></span>)}
            </div>
          </div>
          <LinkColumn title="Quick Links" items={quickLinks} />
          <LinkColumn title="Compliance" items={complianceLinks} />
          <div>
            <h4 className="mb-[22px] text-sm font-semibold text-ice">Research Updates</h4>
            <p className="text-sm leading-snug text-[#bdc9da]">Stay updated with new peptide releases, research findings, and COA updates.</p>
            <NewsletterForm />
          </div>
        </div>
        <div className="mt-[34px] flex flex-col justify-between gap-3 border-t border-[#234667] pb-[70px] pt-[26px] text-xs text-[#8da2bd] sm:flex-row">
          <span>{footer.copyright}</span>
          <div className="flex gap-[18px]">{footer.badges.map((b, i) => { const I = badgeIcons[i]; return <span key={b} className="flex items-center gap-1.5"><I className="h-[11px] w-[11px] text-[#2f6fba]" />{b}</span>; })}</div>
        </div>
      </Container>
    </footer>
  );
}

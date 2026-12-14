import { Download, FileText, Lock, LockOpen, RefreshCw } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { IconBox } from "@/components/ui/IconBox";
import { Pill } from "@/components/ui/Pill";
import { protocolPreview } from "@/data/home";

const perks = [
  { icon: FileText, text: "9+ Expert Protocols" },
  { icon: Download, text: "PDF Downloads" },
  { icon: RefreshCw, text: "Monthly Updates" },
];

export function ProtocolsBanner() {
  return (
    <section className="py-20">
      <Container>
        <div className="grid gap-[70px] overflow-hidden rounded-[28px] p-8 text-white lg:grid-cols-[1fr_280px] lg:p-14"
          style={{ backgroundImage: "linear-gradient(90deg,rgba(2,10,28,.9),rgba(2,10,28,.55)),url(/images/dna.jpg)", backgroundSize: "cover", backgroundPosition: "center" }}>
          <div>
            <Pill className="h-[30px] border border-white/20 bg-white/[0.06] px-[17px] font-display text-xs font-semibold text-[#d3dcea]"><Lock className="h-3 w-3" />Subscriber-Only Access</Pill>
            <h2 className="mb-12 mt-[26px] text-3xl font-extrabold tracking-tight lg:mb-[54px] lg:text-[40px]">Research Protocols <span className="text-[#1f4f8a]">Built by Experts.</span></h2>
            <p className="max-w-[520px] text-[17px] leading-[1.7] text-[#d5dde9]">Access our full library of 2024–2025 university research protocols — 12 stacks, 50+ compounds with complete dosing, cycling, and mechanism data. Unlock for just $30/year.</p>
            <div className="mt-[22px] flex flex-wrap gap-6 text-sm text-[#cdd7e5]">
              {perks.map(({ icon: Icon, text }) => <span key={text} className="flex items-center gap-2"><Icon className="h-3.5 w-3.5 text-[#3b82d6]" />{text}</span>)}
            </div>
          </div>
          <div className="grid content-center gap-3">
            {protocolPreview.map((p) => (
              <div key={p.title} className="flex h-[60px] items-center gap-3 rounded-[14px] border border-white/[0.18] bg-white/[0.04] px-4 font-display text-[12.5px] font-semibold">
                <IconBox icon={p.icon} size="sm" className="bg-white/[0.06] text-[#3b5f8c]" />
                <div>{p.title}<small className="block font-sans text-[11px] font-normal text-[#94a7c0]">{p.sub}</small></div>
                <Lock className="ml-auto h-[13px] w-[13px] text-[#aebbd0]" />
              </div>
            ))}
            <Button href="/research-protocols" className="mt-1 h-[43px] rounded-xl text-sm" icon={<LockOpen className="h-3.5 w-3.5" />}>Unlock All Protocols</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
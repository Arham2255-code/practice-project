import { ShieldCheck } from "lucide-react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import labImage from "@/assets/heroes/about-lab.jpg";
import { aboutStats, missionParagraphs } from "@/data/about";

export function MissionSection() {
  return (
    <section className="py-20">
      <Container className="grid max-w-[1216px] items-start gap-14 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Our Mission" title="Advancing Science Through Quality" className="[&>.eyebrow]:font-sans [&>.eyebrow]:text-[13px] [&>.eyebrow]:tracking-[0.05em]" titleClassName="text-4xl leading-[1.1] lg:text-[40px]" />
          <div className="mt-5 space-y-5 text-base leading-[1.7] text-mute">
            {missionParagraphs.map((p) => <p key={p}>{p}</p>)}
          </div>
          <dl className="mt-8 grid grid-cols-2 gap-4">
            {aboutStats.map((s) => (
              <div key={s.label} className="rounded-2xl border border-line bg-ice px-6 py-5">
                <dd className="font-display text-[28px] font-bold leading-tight text-brand">{s.value}</dd>
                <dt className="mt-1 text-sm text-mute">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <Image src={labImage} alt="Laboratory vials" className="w-full rounded-2xl object-cover" placeholder="empty" />
          <div className="-ml-4 mt-4 flex w-fit flex-col gap-1 whitespace-nowrap rounded-2xl border border-gray-100 bg-white px-5 py-4 shadow-sm">
            <span className="flex items-center gap-2 text-[13px] font-bold"><ShieldCheck className="h-4 w-4 text-brand" />Trusted Source</span>
            <span className="text-xs text-gray-400">United States</span>
          </div>
        </div>
      </Container>
    </section>
  );
}

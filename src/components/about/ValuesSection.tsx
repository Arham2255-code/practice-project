import { Container } from "@/components/ui/Container";
import { IconBox } from "@/components/ui/IconBox";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { aboutValues } from "@/data/about";

export function ValuesSection() {
  return (
    <section className="bg-[#f0f5fa] py-20">
      <Container className="max-w-[1216px]">
        <SectionHeading align="center" eyebrow="Our Values" title="What Drives Us" className="mb-12 [&>.eyebrow]:font-sans [&>.eyebrow]:text-[13px] [&>.eyebrow]:tracking-[0.05em]" titleClassName="text-[32px] font-bold" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {aboutValues.map((v) => (
            <article key={v.title} className="rounded-2xl bg-white p-6">
              <IconBox icon={v.icon} size="lg" className="mb-5 bg-ice" />
              <h3 className="text-base font-bold">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mute">{v.text}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

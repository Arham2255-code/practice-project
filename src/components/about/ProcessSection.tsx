import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { aboutProcess } from "@/data/about";

export function ProcessSection() {
  return (
    <section className="py-20">
      <Container className="max-w-[1216px]">
        <SectionHeading align="center" eyebrow="Our Process" title="Research & Quality Process" className="mb-12 [&>.eyebrow]:font-sans [&>.eyebrow]:text-[13px] [&>.eyebrow]:tracking-[0.05em]" titleClassName="text-[32px] font-bold" />
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {aboutProcess.map((s) => (
            <article key={s.title} className="text-center">
              <Image src={s.image} alt={s.title} className="mx-auto h-[118px] w-[118px] rounded-full border-4 border-ice object-cover" />
              <h3 className="mt-4 text-base font-bold">{s.title}</h3>
              <p className="mx-auto mt-1.5 max-w-[250px] text-sm leading-snug text-gray-400">{s.text}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

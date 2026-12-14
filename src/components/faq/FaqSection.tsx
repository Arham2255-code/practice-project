import { Accordion } from "@/components/ui/Accordion";
import { faqAnswers, faqPlaceholder, type FaqCategory } from "@/data/faq";

export function FaqSection({ category: c }: { category: FaqCategory }) {
  const Icon = c.icon;
  const items = c.questions.map((q, i) => ({ id: `${c.id}-${i}`, question: q, answer: faqAnswers[q] ?? faqPlaceholder }));
  return (
    <section id={c.id} className="scroll-mt-6">
      <div className="mb-5 flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-sky-100 text-brand"><Icon className="h-[18px] w-[18px]" /></span>
        <h2 className="text-2xl font-bold tracking-tight">{c.title}</h2>
      </div>
      <Accordion items={items} />
    </section>
  );
}

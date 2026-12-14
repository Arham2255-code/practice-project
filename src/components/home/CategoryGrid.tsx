import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { IconBox } from "@/components/ui/IconBox";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { categories } from "@/data/home";

export function CategoryGrid() {
  return (
    <section className="bg-ice pb-20 pt-[90px]">
      <Container>
        <SectionHeading align="center" eyebrow="Browse by Category" title="Research Categories" className="mb-[46px] [&>.eyebrow]:font-sans [&>.eyebrow]:text-sm [&>.eyebrow]:font-medium [&>.eyebrow]:tracking-normal" titleClassName="text-4xl" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => (
            <Link key={c.name} href="/shop" className="card-border flex h-[147px] flex-col items-center justify-center gap-1">
              <IconBox icon={c.icon} size="lg" className="mb-3" />
              <h3 className="text-sm font-semibold">{c.name}</h3>
              <small className="text-xs text-[#5f7da3]">{c.count} products</small>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
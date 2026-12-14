import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";

export function PageHero({ crumbs, title, subtitle }: { crumbs: Crumb[]; title: string; subtitle?: string }) {
  return (
    <section className="bg-brand pb-12 pt-14 text-white">
      <Container className="max-w-[1216px]">
        <Breadcrumbs items={crumbs} />
        <h1 className="mt-3 text-4xl font-bold tracking-tight">{title}</h1>
        {subtitle && <p className="mt-2 text-sm text-white/80">{subtitle}</p>}
      </Container>
    </section>
  );
}
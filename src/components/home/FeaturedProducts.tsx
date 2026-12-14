import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCard } from "@/components/product/ProductCard";
import { products } from "@/data/products";

export function FeaturedProducts() {
  const [featured, compact] = [products.slice(0, 2), products.slice(2, 6)];
  return (
    <section className="pb-24 pt-[100px]">
      <Container>
        <div className="mb-[52px] flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading eyebrow="Featured Collection" title="Top Research Peptides" className="max-w-[420px]" titleClassName="text-4xl leading-[1.04] lg:text-[48px]" />
          <Link href="/shop" className="inline-flex items-center gap-2 self-start border-b-[1.5px] border-ink pb-1.5 text-[15px] font-medium">View All 60 Products <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="grid gap-5 lg:grid-cols-2">{featured.map((p) => <ProductCard key={p.slug} product={p} variant="featured" />)}</div>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{compact.map((p) => <ProductCard key={p.slug} product={p} />)}</div>
        <div className="mt-12 text-center"><Button href="/shop" variant="outline" className="h-[51px] rounded-full px-10 font-medium">Explore Full Catalog <ArrowRight className="h-4 w-4" /></Button></div>
      </Container>
    </section>
  );
}
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { TopBar } from "@/components/layout/TopBar";
import { ProductDetail } from "@/components/product/ProductDetail";
import { products } from "@/data/products";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props) {
  const product = products.find((p) => p.slug === params.slug);
  return { title: product ? `${product.name} – AminomaxPro` : "Product not found" };
}

export default function ProductPage({ params }: Props) {
  const product = products.find((p) => p.slug === params.slug);
  if (!product) notFound();

  // Same-category products first, then the rest; never the product itself.
  const others = products.filter((p) => p.slug !== product.slug);
  const related = [...others.filter((p) => p.category === product.category), ...others.filter((p) => p.category !== product.category)].slice(0, 3);

  return (
    <>
      <TopBar />
      <Header cartCount={3} />
      <main>
        <ProductDetail product={product} related={related} />
      </main>
      <Footer />
    </>
  );
}
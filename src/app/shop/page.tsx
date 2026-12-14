import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PageHero } from "@/components/layout/PageHero";
import { TopBar } from "@/components/layout/TopBar";
import { ShopCatalog } from "@/components/shop/ShopCatalog";
import { products } from "@/data/products";

// /shop?q=bpc opens the shop already filtered (the header search uses this).
export default function ShopPage({ searchParams }: { searchParams: { q?: string } }) {
  const q = searchParams.q ?? "";
  return (
    <>
      <TopBar />
      <Header />
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Shop" }]}
        title="Research Peptides Catalog"
        subtitle="54 products available • All products include full COA documentation"
      />
      <main className="mx-auto max-w-[1216px] px-6 py-10">
        <ShopCatalog key={q} products={products} initialSearch={q} />
      </main>
      <Footer />
    </>
  );
}

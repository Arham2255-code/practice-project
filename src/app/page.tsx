import { AgeGate } from "@/components/auth/AgeGate";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { TopBar } from "@/components/layout/TopBar";
import { CalculatorBanner } from "@/components/home/CalculatorBanner";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { CoaSection } from "@/components/home/CoaSection";
import { FeatureStrip } from "@/components/home/FeatureStrip";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { Hero } from "@/components/home/Hero";
import { ProtocolsBanner } from "@/components/home/ProtocolsBanner";

export default function HomePage() {
  return (
    <>
      <TopBar />
      <Header cartCount={3} />
      <main>
        <Hero />
        <FeatureStrip />
        <FeaturedProducts />
        <CategoryGrid />
        <CoaSection />
        <CalculatorBanner />
        <ProtocolsBanner />
      </main>
      <Footer />
      <AgeGate />
    </>
  );
}
import { Calculator } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { IconHero } from "@/components/layout/IconHero";
import { TopBar } from "@/components/layout/TopBar";
import { CalculatorForm } from "@/components/tools/CalculatorForm";
import { CalculatorSidePanels } from "@/components/tools/CalculatorSidePanels";
import { Container } from "@/components/ui/Container";
import { calculatorContent } from "@/data/calculator";

export const metadata = { title: `${calculatorContent.title} – AminomaxPro` };

export default function PeptideCalculatorPage() {
  return (
    <>
      <TopBar />
      <Header cartCount={3} />
      <IconHero icon={Calculator} title={calculatorContent.title} subtitle={calculatorContent.subtitle} />
      <main>
        <Container className="grid max-w-[1000px] items-start gap-6 py-12 lg:grid-cols-2">
          <CalculatorForm />
          <CalculatorSidePanels />
        </Container>
      </main>
      <Footer />
    </>
  );
}

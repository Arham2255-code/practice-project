import { Calculator } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { IconBox } from "@/components/ui/IconBox";

export function CalculatorBanner() {
  return (
    <section className="bg-navy px-6 py-20 text-center text-white">
      <IconBox icon={Calculator} size="lg" className="mx-auto mb-6 h-[62px] w-[62px] rounded-2xl bg-[#123a63] text-[#aac2e0] [&>svg]:h-6 [&>svg]:w-6" />
      <h2 className="text-4xl font-bold leading-tight tracking-tight">Peptide Reconstitution Calculator</h2>
      <p className="mx-auto mb-9 mt-[18px] max-w-[560px] text-[17px] leading-relaxed text-[#d0d9e6]">Calculate exact reconstitution volumes, dosages, and concentrations for your research peptides with our precision calculator tool.</p>
      <Button href="/peptide-calculator" icon={<Calculator className="h-3.5 w-3.5" />} className="h-[55px] px-8 font-semibold">Open Calculator</Button>
    </section>
  );
}
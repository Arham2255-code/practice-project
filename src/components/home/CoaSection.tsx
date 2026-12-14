import { Download, Eye, FileText } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { CheckList } from "@/components/ui/CheckList";
import { IconBox } from "@/components/ui/IconBox";
import { KeyValueRow } from "@/components/ui/KeyValueRow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { coaChecklist, coaSample } from "@/data/home";

export function CoaSection() {
  return (
    <section className="py-20">
      <Container className="grid items-center gap-[70px] lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Full Transparency" title={<>Certificate of Analysis<br />for Every Product</>} className="[&>.eyebrow]:font-sans [&>.eyebrow]:text-sm [&>.eyebrow]:font-medium [&>.eyebrow]:tracking-[0.02em]" titleClassName="text-[38px] leading-[1.1]" />
          <p className="mb-0 mt-6 max-w-[575px] text-[17px] leading-[1.7] text-mute">Every peptide we supply comes with a comprehensive Certificate of Analysis (COA) from an independent third-party laboratory. Our COAs include purity testing, identity confirmation, and full spectroscopic data.</p>
          <div className="my-[26px] mb-[34px]"><CheckList items={coaChecklist} /></div>
          <Button href="/coas" size="sm" className="h-[47px] px-6" icon={<FileText className="h-3.5 w-3.5" />}>Browse COA Library</Button>
        </div>
        <div className="relative rounded-[20px] border border-line bg-ice p-8 before:absolute before:-right-5 before:-top-4 before:h-[78px] before:w-[78px] before:rounded-full before:bg-[#96aac8]/35 after:absolute after:-bottom-4 after:-left-4 after:h-12 after:w-12 after:rounded-full after:bg-[#96aac8]/35">
          <div className="relative z-10 mb-[22px] flex justify-between">
            <div><h3 className="text-base font-bold">{coaSample.title}</h3><small className="text-[12.5px] text-[#8591a3]">{coaSample.subtitle}</small></div>
            <IconBox icon={FileText} />
          </div>
          {coaSample.rows.map(([k, v]) => <KeyValueRow key={k} label={k} value={v} />)}
          <div className="mt-5 grid grid-cols-2 gap-3">
            <Button variant="dark" size="sm" className="h-[38px] rounded-[9px] font-sans font-medium" icon={<Download className="h-3 w-3" />}>Download COA</Button>
            <Button variant="outline" size="sm" className="h-[38px] rounded-[9px] font-sans font-medium" icon={<Eye className="h-3 w-3" />}>View Online</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
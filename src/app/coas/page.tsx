import { FileText } from "lucide-react";
import { CoaLibrary } from "@/components/coa/CoaLibrary";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { IconHero } from "@/components/layout/IconHero";
import { TopBar } from "@/components/layout/TopBar";
import { coaLibraryContent as c } from "@/data/coaLibrary";
import { coaRecords } from "@/data/coaRecords";

export const metadata = { title: "COA Library – AminomaxPro" };

// /coas?sku=YPB.282 opens the library already searched for that product (the shop's COA buttons use this).
export default function CoasPage({ searchParams }: { searchParams: { sku?: string } }) {
  const stats = [{ value: String(coaRecords.length), label: "COAs Available" }, ...c.stats];
  return (
    <>
      <TopBar />
      <Header cartCount={3} />
      <IconHero icon={FileText} title={c.title} subtitle={c.subtitle}>
        <dl className="mx-auto mt-8 flex max-w-[640px] flex-wrap justify-center gap-y-4">
          {stats.map((s) => (
            <div key={s.label} className="px-6 [&:not(:last-child)]:border-r [&:not(:last-child)]:border-white/25">
              <dd className="font-display text-2xl font-bold">{s.value}</dd>
              <dt className="text-xs text-white/80">{s.label}</dt>
            </div>
          ))}
        </dl>
      </IconHero>
      <main><CoaLibrary records={coaRecords} initialQuery={searchParams.sku ?? ""} /></main>
      <Footer />
    </>
  );
}

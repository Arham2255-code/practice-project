import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { TopBar } from "@/components/layout/TopBar";
import { ProtocolsView } from "@/components/protocols/ProtocolsView";

export const metadata = { title: "Research Protocols – AminomaxPro" };

export default function ResearchProtocolsPage() {
  return (
    <>
      <TopBar />
      <Header cartCount={3} />
      <main><ProtocolsView /></main>
      <Footer />
    </>
  );
}

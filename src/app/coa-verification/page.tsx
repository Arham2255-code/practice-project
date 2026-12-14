import { ShieldCheck } from "lucide-react";
import { CoaVerifier } from "@/components/coa/CoaVerifier";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { IconHero } from "@/components/layout/IconHero";
import { TopBar } from "@/components/layout/TopBar";

export const metadata = { title: "COA Verification – AminomaxPro" };

export default function CoaVerificationPage() {
  return (
    <>
      <TopBar />
      <Header />
      <IconHero icon={ShieldCheck} title="COA Verification" subtitle="Check that a Certificate of Analysis is on file for your product reference." />
      <main className="px-6 py-14"><CoaVerifier /></main>
      <Footer />
    </>
  );
}

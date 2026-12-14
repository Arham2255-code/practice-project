import { MissionSection } from "@/components/about/MissionSection";
import { ProcessSection } from "@/components/about/ProcessSection";
import { ValuesSection } from "@/components/about/ValuesSection";
import { CenteredHero } from "@/components/layout/CenteredHero";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { TopBar } from "@/components/layout/TopBar";
import { CtaBanner } from "@/components/ui/CtaBanner";
import heroImage from "@/assets/heroes/about.jpg";

export const metadata = { title: "About Us – AminomaxPro" };

export default function AboutPage() {
  return (
    <>
      <TopBar />
      <Header user={{ name: "john" }} />
      <CenteredHero
        title="About AminomaxPro"
        subtitle="Dedicated to advancing scientific research by providing the highest quality research-grade peptides to verified institutions worldwide."
        image={heroImage}
      />
      <main>
        <MissionSection />
        <ValuesSection />
        <ProcessSection />
      </main>
      <CtaBanner
        title="Ready to Start Your Research?"
        text="Register your institution today and gain access to our full catalog of research-grade peptides."
        primary={{ label: "Register Institution", href: "/register" }}
        secondary={{ label: "Browse Catalog", href: "/shop" }}
      />
      <Footer />
    </>
  );
}

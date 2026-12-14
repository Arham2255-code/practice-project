import { CenteredHero } from "@/components/layout/CenteredHero";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { TopBar } from "@/components/layout/TopBar";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactInfo } from "@/components/contact/ContactInfo";
import { Container } from "@/components/ui/Container";

export const metadata = { title: "Contact Us – AminomaxPro" };

export default function ContactPage() {
  return (
    <>
      <TopBar />
      <Header cartCount={3} />
      <CenteredHero title="Contact Us" subtitle="Have questions about our peptides, COAs, or ordering process? Our research team is here to help." />
      <main>
        <Container className="grid max-w-[1216px] gap-12 py-16 lg:grid-cols-2">
          <section>
            <h2 className="mb-6 text-[26px] font-bold tracking-tight">Send a Message</h2>
            <ContactForm />
          </section>
          <section>
            <h2 className="mb-6 text-[26px] font-bold tracking-tight">Get in Touch</h2>
            <ContactInfo />
          </section>
        </Container>
      </main>
      <Footer />
    </>
  );
}

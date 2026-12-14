import { Headset, Mail, MessageSquare } from "lucide-react";
import Link from "next/link";
import { FaqCategoryNav } from "@/components/faq/FaqCategoryNav";
import { FaqSection } from "@/components/faq/FaqSection";
import { CenteredHero } from "@/components/layout/CenteredHero";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { TopBar } from "@/components/layout/TopBar";
import heroImage from "@/assets/heroes/faq.jpg";
import { faqCategories } from "@/data/faq";

export const metadata = { title: "FAQ – AminomaxPro" };

export default function FaqPage() {
  return (
    <>
      <TopBar />
      <Header cartCount={3} />
      <CenteredHero eyebrow="Help Center" title="Frequently Asked Questions" subtitle="Everything you need to know about ordering, payments, and our products." image={heroImage} />
      <FaqCategoryNav categories={faqCategories} />

      <main className="mx-auto max-w-[936px] space-y-12 px-6 py-14">
        {faqCategories.map((c) => <FaqSection key={c.id} category={c} />)}
      </main>

      <section className="bg-[#eef5fd] px-6 py-14 text-center">
        <span className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-sky-100 text-brand"><Headset className="h-6 w-6" /></span>
        <h2 className="text-[26px] font-bold tracking-tight">Still have questions?</h2>
        <p className="mx-auto mt-3 max-w-[600px] text-[15px] text-mute">Our support team is available Mon–Fri, 9am–6pm EST. We typically respond within a few hours.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href="mailto:cs@aminomaxpro.com" className="inline-flex h-11 items-center gap-2 rounded-xl bg-brand-dark px-6 text-sm font-semibold text-white"><Mail className="h-3.5 w-3.5" />cs@aminomaxpro.com</a>
          <Link href="/contact" className="inline-flex h-11 items-center gap-2 rounded-xl border border-gray-200 bg-white px-6 text-sm font-semibold text-gray-700"><MessageSquare className="h-3.5 w-3.5" />Send a Message</Link>
        </div>
      </section>
      <Footer />
    </>
  );
}

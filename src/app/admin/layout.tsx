import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { TopBar } from "@/components/layout/TopBar";
import { requireAdmin } from "@/lib/admin";

export const dynamic = "force-dynamic";

const tabs = [
  { label: "Orders", href: "/admin" },
  { label: "Messages", href: "/admin/messages" },
  { label: "Protocol requests", href: "/admin/protocol-requests" },
  { label: "Subscribers", href: "/admin/subscribers" },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <>
      <TopBar />
      <Header />
      <div className="mx-auto max-w-[1100px] px-6 py-10">
        <h1 className="mb-5 text-2xl font-extrabold">Admin</h1>
        <nav className="mb-6 flex flex-wrap gap-2">{tabs.map((t) => <Link key={t.href} href={t.href} className="rounded-full bg-ice px-4 py-1.5 text-xs font-semibold text-brand">{t.label}</Link>)}</nav>
        {children}
      </div>
      <Footer />
    </>
  );
}

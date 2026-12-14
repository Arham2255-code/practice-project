import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { TopBar } from "@/components/layout/TopBar";

export const metadata = { title: "Page not found – AminomaxPro" };

export default function NotFound() {
  return (
    <>
      <TopBar />
      <Header />
      <main className="grid min-h-[50vh] place-items-center px-6 py-20 text-center">
        <div>
          <p className="font-display text-7xl font-extrabold text-brand">404</p>
          <h1 className="mt-3 text-2xl font-bold">Page not found</h1>
          <p className="mx-auto mt-2 max-w-[420px] text-sm text-mute">The page you are looking for does not exist or has moved.</p>
          <div className="mt-6 flex justify-center gap-3">
            <Link href="/" className="inline-flex h-11 items-center rounded-xl bg-brand-dark px-6 text-sm font-semibold text-white">Go Home</Link>
            <Link href="/shop" className="inline-flex h-11 items-center rounded-xl border border-gray-200 px-6 text-sm font-semibold text-gray-600">Browse the Shop</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

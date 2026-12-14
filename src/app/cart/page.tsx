import { CartView } from "@/components/cart/CartView";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { TopBar } from "@/components/layout/TopBar";

export const metadata = { title: "Shopping Cart – AminomaxPro" };

export default function CartPage() {
  return (
    <>
      <TopBar />
      <Header cartCount={3} />
      <main><CartView /></main>
      <Footer />
    </>
  );
}

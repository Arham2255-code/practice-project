import type { Metadata } from "next";
import { CartProvider } from "@/components/cart/CartProvider";
import { inter, roboto, robotoMono } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "AminomaxPro – Precision Peptides Built for Science",
  description: "Research-grade peptides with third-party testing and full COA.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${roboto.variable} ${robotoMono.variable}`}>
      <body>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}

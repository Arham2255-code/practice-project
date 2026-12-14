"use client";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { CheckoutModal } from "@/components/checkout/CheckoutModal";
import { Container } from "@/components/ui/Container";
import { calcTotals } from "@/lib/cart";
import { postJson } from "@/lib/http";
import { CartItemRow } from "./CartItemRow";
import { itemKey, useCart } from "./CartProvider";
import { OrderSummary } from "./OrderSummary";

export function CartView() {
  const { items, ready, setQty, remove, clear } = useCart();
  const [coupon, setCoupon] = useState<{ code: string; percent: number } | null>(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const totals = useMemo(() => calcTotals(items, coupon?.percent ?? 0), [items, coupon]);

  // The server decides whether a coupon is valid.
  const applyCoupon = async (code: string) => {
    const r = await postJson<{ error?: string; percent?: number; code?: string }>("/api/coupons/validate", { code });
    if (!r.ok) return { error: r.data.error ?? "Invalid coupon code." };
    setCoupon({ code: String(r.data.code), percent: Number(r.data.percent) });
    return { percent: Number(r.data.percent) };
  };

  return (
    <Container className="max-w-[1216px] py-12">
      <h1 className="mb-8 text-[32px] font-extrabold tracking-tight">Shopping Cart</h1>

      {!ready ? (
        <p className="py-16 text-center text-sm text-mute" aria-busy>Loading your cart…</p>
      ) : items.length === 0 && !checkoutOpen ? (
        <div className="rounded-2xl border border-dashed border-line p-12 text-center">
          <p className="text-mute">Your cart is empty.</p>
          <Link href="/shop" className="mt-4 inline-block font-semibold text-brand">Browse the catalog</Link>
        </div>
      ) : (
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_380px]">
          <div>
            <ul className="space-y-4">
              {items.map((item) => (
                <CartItemRow key={itemKey(item)} item={item} onQty={(q) => setQty(itemKey(item), q)} onRemove={() => remove(itemKey(item))} />
              ))}
            </ul>
            <Link href="/shop" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-brand-dark"><ArrowLeft className="h-3.5 w-3.5" />Continue Shopping</Link>
          </div>
          <OrderSummary totals={totals} onApplyCoupon={applyCoupon} onCheckout={() => setCheckoutOpen(true)} />
        </div>
      )}

      {/* The cart is emptied only when the confirmation screen is closed. */}
      <CheckoutModal open={checkoutOpen} onClose={() => setCheckoutOpen(false)} onComplete={clear} items={items} totals={totals} couponCode={coupon?.code} />
    </Container>
  );
}

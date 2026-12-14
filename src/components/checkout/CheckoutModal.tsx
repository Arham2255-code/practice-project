"use client";
import { X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import type { CartItem, Totals } from "@/lib/cart";
import { postJson } from "@/lib/http";
import { CheckoutStepper } from "./CheckoutStepper";
import { ConfirmationStep } from "./ConfirmationStep";
import { PaymentStep } from "./PaymentStep";
import { emptyShipping, ShippingStep, type ShippingInfo } from "./ShippingStep";

type Props = { open: boolean; onClose: () => void; onComplete?: () => void; items: CartItem[]; totals: Totals; couponCode?: string };

export function CheckoutModal({ open, onClose, onComplete, items, totals, couponCode }: Props) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [shipping, setShipping] = useState<ShippingInfo>(emptyShipping);
  const [orderId, setOrderId] = useState("");
  const [error, setError] = useState("");
  const [needsLogin, setNeedsLogin] = useState(false);
  const [busy, setBusy] = useState(false);

  const close = () => {
    if (step === 3) onComplete?.(); // order finished: now empty the cart
    onClose();
    setStep(1);
    setError(""); setNeedsLogin(false);
  };

  // Saves the order on the server. Prices are re-checked there; payment is not connected yet.
  const placeOrder = async () => {
    if (busy) return;
    setBusy(true); setError(""); setNeedsLogin(false);
    const r = await postJson<{ error?: string; orderNumber?: string }>("/api/orders", {
      shipping: { ...shipping },
      items: items.map((i) => ({ sku: i.sku, size: i.size, qty: i.qty })),
      couponCode,
    });
    setBusy(false);
    if (r.status === 401) { setNeedsLogin(true); return setError("Please sign in to place your order."); }
    if (!r.ok) return setError(r.data.error ?? "Could not place your order. Please try again.");
    setOrderId(String(r.data.orderNumber));
    setStep(3);
  };

  return (
    <Modal open={open} labelledBy="checkout-title" className="max-w-[560px] overflow-hidden">
      <div className="border-b border-gray-100 px-6 pb-4 pt-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 id="checkout-title" className="text-xl font-bold">{step === 3 ? "Order Confirmed!" : "Secure Checkout"}</h2>
          <button type="button" onClick={close} aria-label="Close checkout" className="text-gray-400"><X className="h-4 w-4" /></button>
        </div>
        {step !== 3 && <CheckoutStepper current={step} />}
      </div>

      {error && (
        <p role="alert" className="mx-6 mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error} {needsLogin && <Link href="/login" className="font-semibold underline">Sign in</Link>}
        </p>
      )}

      {step === 1 && <ShippingStep value={shipping} onChange={setShipping} onNext={() => { setError(""); setStep(2); }} items={items} totals={totals} />}
      {step === 2 && <PaymentStep total={totals.total} onBack={() => setStep(1)} onPlaceOrder={placeOrder} />}
      {step === 3 && <ConfirmationStep orderId={orderId} items={items} totals={totals} onClose={close} />}
    </Modal>
  );
}

import { Check, Truck } from "lucide-react";
import Link from "next/link";
import type { CartItem, Totals } from "@/lib/cart";
import { OrderLines } from "./OrderLines";

type Props = { orderId: string; items: CartItem[]; totals: Totals; onClose: () => void };

export function ConfirmationStep({ orderId, items, totals, onClose }: Props) {
  return (
    <div className="space-y-5 p-6 text-center">
      <span className="mx-auto grid h-[70px] w-[70px] place-items-center rounded-full bg-green-50"><span className="grid h-8 w-8 place-items-center rounded-full bg-green-500 text-white"><Check className="h-4 w-4" strokeWidth={3} /></span></span>
      <div>
        <h3 className="text-2xl font-extrabold">Order Placed!</h3>
        <p className="mt-2 text-sm text-gray-500">Thank you for your order.</p>
        <p className="mt-1 text-xs text-gray-400">Order ID: <b className="font-mono text-sm text-ink">{orderId}</b></p>
      </div>
      <div className="text-left"><OrderLines items={items} totals={totals} title="Order Details" /></div>
      <p className="flex gap-2.5 rounded-xl border border-yellow-200 bg-[#fffbe6] p-4 text-left text-xs leading-relaxed text-[#b4540a]">
        <Truck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
        <span><b className="block text-[#a3470a]">What happens next</b>Your order has been received. Our team will contact you with the next steps.</span>
      </p>
      <Link href="/shop" onClick={onClose} className="flex h-12 w-full items-center justify-center rounded-xl bg-brand-dark text-sm font-semibold text-white">Continue Shopping</Link>
    </div>
  );
}

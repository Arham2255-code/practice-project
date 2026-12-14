import Image from "next/image";
import { X } from "lucide-react";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { money, type CartItem } from "@/lib/cart";

type Props = { item: CartItem; onQty: (qty: number) => void; onRemove: () => void };

export function CartItemRow({ item, onQty, onRemove }: Props) {
  return (
    <li className="flex flex-wrap items-center gap-x-5 gap-y-3 rounded-2xl border border-gray-200 bg-white p-4">
      <span className="grid h-[94px] w-[74px] shrink-0 place-items-center rounded-xl bg-[#f7f8fa]">
        <Image src={item.image} alt={item.name} width={50} height={80} className="h-20 w-auto" />
      </span>
      <div className="min-w-[140px] flex-1">
        <p className="font-mono text-[11px] tracking-wider text-gray-400">{item.sku}</p>
        <h3 className="text-[15px] font-bold">{item.name}</h3>
        <p className="text-xs text-gray-400">{item.size} vial</p>
        <p className="mt-1 text-[13px] font-bold text-brand">{money(item.price)} each</p>
      </div>
      <QuantityStepper value={item.qty} onChange={onQty} />
      <p className="w-20 text-right text-[15px] font-bold text-brand">{money(item.price * item.qty)}</p>
      <button type="button" onClick={onRemove} aria-label={`Remove ${item.name}`} className="text-gray-400 hover:text-ink"><X className="h-4 w-4" /></button>
    </li>
  );
}

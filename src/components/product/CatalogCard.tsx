"use client";
import Image from "next/image";
import Link from "next/link";
import { Check, FileText, ShoppingCart } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { Button } from "@/components/ui/Button";
import { SizeSelector } from "./SizeSelector";
import type { Product } from "@/data/products";

export function CatalogCard({ product: p }: { product: Product }) {
  const { add } = useCart();
  const [size, setSize] = useState(p.options[0].size);
  const [added, setAdded] = useState(false);
  const price = p.options.find((o) => o.size === size)?.price ?? p.options[0].price;
  const hasChoice = p.options.length > 1;

  const addToCart = () => {
    add({ sku: p.sku, name: p.name, size, price, qty: 1, image: p.image });
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <article className="flex flex-col overflow-hidden rounded-[20px] border border-[#e5e7eb] bg-white">
      <Link href={`/shop/${p.slug}`} className="relative flex h-[175px] justify-center overflow-hidden">
        <span className="absolute left-4 top-3.5 font-mono text-xs tracking-wider text-gray-400">{p.sku}</span>
        <span className="absolute right-3 top-3 rounded bg-brand-dark px-2 py-0.5 font-mono text-[11px] font-medium text-white">{p.purity}</span>
        <Image src={p.image} alt={p.name} width={200} height={300} className="h-[175px] w-auto object-contain" />
      </Link>
      <div className="flex flex-1 flex-col px-4 pb-4 pt-5">
        <span className="text-xs text-gray-400">{p.category}</span>
        <h3 className="mt-1 text-[15px] font-bold"><Link href={`/shop/${p.slug}`}>{p.name}</Link></h3>
        <p className="mt-2 line-clamp-2 min-h-[40px] text-[13px] leading-snug text-[#9aa3af]">{p.description}</p>
        <div className="mt-3"><SizeSelector options={p.options} value={size} onChange={setSize} /></div>
        <div className="mt-auto pt-4">
          <p className="font-mono text-xs tracking-wider text-gray-400">{p.sku}</p>
          <div className="flex items-center justify-between">
            <p className="font-display text-[22px] font-bold">${price.toFixed(2)}<span className="ml-1.5 text-xs font-normal text-mute">/ vial</span></p>
            {hasChoice && <span className="rounded-full bg-ice px-2.5 py-1 text-[11px] font-medium text-brand">{size} selected</span>}
          </div>
        </div>
        <Button type="button" onClick={addToCart} variant="dark" className="mt-3 h-10 w-full rounded-[10px] text-[13px]" icon={added ? <Check className="h-3.5 w-3.5" /> : <ShoppingCart className="h-3.5 w-3.5" />}>
          {added ? "Added to cart" : "Add to Cart"}
        </Button>
        <Button href={`/coas?sku=${p.sku}`} variant="outlineBrand" className="mt-2 h-10 w-full rounded-[10px] text-[13px]" icon={<FileText className="h-3.5 w-3.5" />}>View / Download COA</Button>
      </div>
    </article>
  );
}

"use client";
import Image from "next/image";
import Link from "next/link";
import { Check, FileText, ShieldCheck, ShoppingCart, TestTube, Truck } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { Tabs, type TabItem } from "@/components/ui/Tabs";
import type { Product } from "@/data/products";
import { RelatedProductCard } from "./RelatedProductCard";
import { SizeSelector } from "./SizeSelector";
import { SpecsTable } from "./SpecsTable";

const tabs: TabItem[] = [
  { id: "description", label: "Description" },
  { id: "coa", label: "COA Details" },
  { id: "storage", label: "Storage Instructions" },
];

const trust = [
  { icon: ShieldCheck, text: "CGLP Certified Lab" },
  { icon: TestTube, text: "3rd Party Tested" },
  { icon: Truck, text: "Fast Shipping" },
];

const researchNotice =
  "This product is supplied as a lyophilized powder for research purposes only. It is not intended for human consumption, therapeutic use, or veterinary use. All products are manufactured under strict quality control conditions and are accompanied by a full Certificate of Analysis.";

const chip = "rounded-full bg-ice px-3 py-1 text-xs font-medium";
const label = "mb-2.5 block text-[15px] font-semibold";

export function ProductDetail({ product: p, related }: { product: Product; related: Product[] }) {
  const { add } = useCart();
  const [size, setSize] = useState(p.options[0].size);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState("description");
  const [added, setAdded] = useState(false);

  const price = p.options.find((o) => o.size === size)?.price ?? p.options[0].price;
  const total = (price * qty).toFixed(2);
  const inStock = p.inStock !== false;

  const addToCart = () => {
    add({ sku: p.sku, name: p.name, size, price, qty, image: p.image });
    setAdded(true);
    setTimeout(() => setAdded(false), 2200);
  };

  // Rows without data (e.g. no formula for a product yet) are simply left out.
  const specRows: [string, string][] = [
    ["SKU (selected)", p.sku],
    ["Dosage", size],
    ...(p.specs
      ? ([
          ["Molecular Formula", p.specs.formula],
          ["Molecular Weight", p.specs.weight],
          ["CAS Number", p.specs.cas],
        ] as [string, string][])
      : []),
    ["Purity", p.purity.replace(" Pure", "")],
    ...(p.specs ? ([["Storage", p.specs.storage]] as [string, string][]) : []),
  ];

  return (
    <Container className="max-w-[1216px] pb-16 pt-10">
      <div className="grid gap-x-20 gap-y-10 lg:grid-cols-2">
        <div>
          <div className="flex min-h-[520px] items-center justify-center">
            <Image src={p.image} alt={p.name} width={360} height={540} priority className="h-[480px] w-auto" />
          </div>
          <span className="mt-4 grid h-20 w-20 place-items-center rounded-xl border-2 border-brand bg-white">
            <Image src={p.image} alt="" width={40} height={60} className="h-14 w-auto" />
          </span>
        </div>

        <div>
          <p className="font-mono text-xs tracking-wider text-gray-400">SKU: {p.sku}</p>
          <h1 className="mt-2 text-[32px] font-bold leading-tight">{p.name}</h1>
          <div className="mt-3 flex flex-wrap gap-2">
            <span className={`${chip} text-brand`}>{p.category}</span>
            <span className={chip}>{p.purity.replace(" Pure", " Purity")}</span>
            {inStock && <span className={chip}>In Stock</span>}
          </div>

          <p className="mt-5 font-display text-[40px] font-bold leading-none">
            ${price.toFixed(2)}
            <span className="ml-2 text-base font-normal text-mute">/ vial</span>
          </p>

          <div className="mt-5">
            <span className={label}>Select Dosage</span>
            <SizeSelector large options={p.options} value={size} onChange={setSize} />
          </div>

          <div className="mt-6">
            <span className={label}>Quantity</span>
            <div className="flex items-center gap-4">
              <QuantityStepper value={qty} onChange={setQty} />
              <span className="text-sm text-mute">Total: <b className="text-ink">${total}</b></span>
            </div>
          </div>

          <hr className="my-6 border-gray-200" />
          <SpecsTable rows={specRows} />

          <Button type="button" onClick={addToCart} variant="dark" size="lg" className="mt-6 w-full" icon={added ? <Check className="h-4 w-4" /> : <ShoppingCart className="h-4 w-4" />}>
            {added ? "Added to cart" : `Add ${size} to Cart — $${total}`}
          </Button>
          {added && <p role="status" className="mt-2 text-center text-sm"><Link href="/cart" className="font-semibold text-brand">View cart →</Link></p>}
          <Button href={`/coas?sku=${p.sku}`} variant="outlineBrand" size="lg" className="mt-3 w-full" icon={<FileText className="h-4 w-4" />}>
            View COA — {size} ({p.sku})
          </Button>

          <ul className="mt-6 flex flex-wrap justify-center gap-6 border-t border-gray-200 pt-4 text-xs text-gray-400">
            {trust.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-1.5"><Icon className="h-3 w-3" />{text}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-16">
        <Tabs items={tabs} active={tab} onChange={setTab} />
        <div className="max-w-[760px] space-y-4 py-6 text-[15px] leading-relaxed text-gray-600">
          {tab === "description" && (
            <>
              {p.description && <p>{p.description}</p>}
              <p>{researchNotice}</p>
            </>
          )}
          {tab === "coa" && <p>A full Certificate of Analysis is available for {p.sku}. Use the “View COA” button above to open it.</p>}
          {tab === "storage" && <p>{p.specs?.storage ?? "Storage details are included with your order."}</p>}
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-5 text-2xl font-bold">Related Products</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {related.map((r) => <RelatedProductCard key={r.slug} product={r} />)}
          </div>
        </section>
      )}
    </Container>
  );
}

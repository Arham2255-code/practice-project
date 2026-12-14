import { Building2, Clock, Gift, Truck } from "lucide-react";

const details = [
  { icon: Building2, text: "UPS Ground" },
  { icon: Clock, text: "3–5 Business Days" },
];

/** Shipping-only block: the two price cards and the free-shipping banner. */
export function ShippingOptions() {
  return (
    <div className="space-y-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <article className="rounded-2xl border border-gray-200 bg-white p-6">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-gray-100 text-gray-500"><Truck className="h-[18px] w-[18px]" /></span>
          <h2 className="mt-5 text-base font-bold">Standard Shipping</h2>
          <ul className="mt-3 space-y-2 text-sm text-gray-500">
            {details.map(({ icon: Icon, text }) => <li key={text} className="flex items-center gap-2"><Icon className="h-3.5 w-3.5 text-gray-400" />{text}</li>)}
          </ul>
          <p className="mt-3 font-display text-2xl font-extrabold">$15.00</p>
        </article>

        <article className="relative rounded-2xl border-2 border-brand bg-ice p-6">
          <span className="absolute right-3 top-3 rounded-full bg-brand px-3 py-1 text-xs font-bold text-white">Best Value</span>
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand text-white"><Gift className="h-[18px] w-[18px]" /></span>
          <h2 className="mt-5 text-base font-bold">Free Shipping</h2>
          <p className="text-xs font-semibold text-brand">On orders over $250</p>
          <ul className="mt-3 space-y-2 text-sm text-gray-500">
            {details.map(({ icon: Icon, text }) => <li key={text} className="flex items-center gap-2"><Icon className="h-3.5 w-3.5 text-gray-400" />{text}</li>)}
          </ul>
          <p className="mt-3 font-display text-2xl font-extrabold text-brand">FREE</p>
        </article>
      </div>

      <div className="rounded-2xl bg-brand px-6 py-5 text-white">
        <div className="flex items-center gap-4">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/20"><Gift className="h-[18px] w-[18px]" /></span>
          <div>
            <p className="font-display text-base font-bold">Free Shipping on Orders $250+</p>
            <p className="text-xs text-white/80">Automatically applied at checkout — no code needed</p>
          </div>
        </div>
        <div className="mt-4 h-2 rounded-full bg-white" />
        <p className="mt-2 text-xs text-white/80">Add $250+ to your cart and shipping is on us</p>
      </div>
    </div>
  );
}

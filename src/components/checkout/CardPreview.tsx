import { CreditCard } from "lucide-react";

type Props = { number: string; name: string; expiry: string };

/** Decorative card that mirrors what the customer types. Nothing here is sent anywhere. */
export function CardPreview({ number, name, expiry }: Props) {
  const digits = number.replace(/\s/g, "").padEnd(16, "•").slice(0, 16).match(/.{1,4}/g) ?? [];
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0b2a4a] via-[#0e335b] to-[#1a4f8a] p-5 text-white shadow-lg">
      <div className="flex items-start justify-between">
        <span className="block h-8 w-10 rounded-md bg-yellow-300" aria-hidden />
        <CreditCard className="h-4 w-4 text-white/70" aria-hidden />
      </div>
      <p className="mt-4 font-mono text-base tracking-[0.2em]" aria-hidden>{digits.join(" ")}</p>
      <div className="mt-5 flex items-end justify-between text-[11px]">
        <div><p className="text-white/60">Card Holder</p><p className="mt-0.5 text-[13px] font-bold uppercase">{name || "Your Name"}</p></div>
        <div className="text-right"><p className="text-white/60">Expires</p><p className="mt-0.5 text-[13px] font-bold">{expiry || "MM/YY"}</p></div>
      </div>
    </div>
  );
}

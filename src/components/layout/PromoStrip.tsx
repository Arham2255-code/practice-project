import Link from "next/link";
import { Gift } from "lucide-react";

export function PromoStrip() {
  return (
    <div className="flex h-[42px] items-center justify-center gap-[7px] bg-navy/90 px-2 text-center text-[11px] text-white sm:text-sm">
      <Gift className="h-[13px] w-[13px] text-[#7fa3cf]" />
      <Link href="/register" className="font-medium underline">Register</Link> &amp; get an exclusive <b>10% off</b> welcome coupon sent to your email
      <span className="text-[#aab9cc]">• Free shipping over $250</span>
    </div>
  );
}
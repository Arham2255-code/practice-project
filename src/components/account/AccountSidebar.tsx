"use client";
import { Bell, CreditCard, Download, Gauge, MapPin, Medal, ShoppingBag, UserCog } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

const items = [
  { label: "Dashboard", href: "/account", icon: Gauge },
  { label: "Orders", href: "/account/orders", icon: ShoppingBag },
  { label: "Downloads", href: "/account/downloads", icon: Download },
  { label: "Stock Notifications", href: "/account/stock-notifications", icon: Bell },
  { label: "Addresses", href: "/account/addresses", icon: MapPin },
  { label: "Payment Methods", href: "/account/payment-methods", icon: CreditCard },
  { label: "Account Details", href: "/account/details", icon: UserCog },
  { label: "Points & Rewards", href: "/account/points", icon: Medal },
];

export function AccountSidebar({ user }: { user: { name: string; email: string } }) {
  const path = usePathname();
  return (
    <aside className="h-fit overflow-hidden rounded-2xl border border-gray-200 bg-white">
      <div className="flex items-center gap-3 border-b border-gray-100 p-4">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-brand font-display text-sm font-bold text-white">{user.name[0]?.toUpperCase()}</span>
        <div className="min-w-0"><p className="truncate text-[13px] font-bold">{user.name}</p><p className="truncate text-[11px] text-gray-400">{user.email}</p></div>
      </div>
      <nav aria-label="My account">
        {items.map(({ label, href, icon: Icon }) => {
          const active = href === "/account" ? path === href : path.startsWith(href);
          return (
            <Link key={href} href={href} aria-current={active ? "page" : undefined}
              className={cn("flex items-center gap-3 border-b border-gray-50 px-5 py-3.5 text-[13.5px]", active ? "border-l-2 border-l-brand bg-ice font-semibold text-ink" : "text-gray-600")}>
              <Icon className="h-4 w-4 shrink-0 text-gray-400" />
              <span className="flex-1">{label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}

"use client";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const names: Record<string, string> = {
  orders: "Orders", downloads: "Downloads", "stock-notifications": "Stock Notifications",
  addresses: "Addresses", "payment-methods": "Payment Methods", details: "Account Details", points: "Points & Rewards",
};

export function AccountBreadcrumbs() {
  const section = usePathname().split("/")[2];
  const crumbs = [{ label: "Home", href: "/" }, { label: "My Account", href: "/account" }, ...(section && names[section] ? [{ label: names[section] }] : [])];
  return (
    <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-[13px] text-gray-400">
      {crumbs.map((c, i) => (
        <span key={c.label} className="flex items-center gap-2">
          {i > 0 && <ChevronRight className="h-3 w-3" />}
          {"href" in c && c.href ? <Link href={c.href} className={i === crumbs.length - 2 ? "text-ink" : ""}>{c.label}</Link> : <span>{c.label}</span>}
        </span>
      ))}
    </nav>
  );
}

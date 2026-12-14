"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Search, ShoppingCart, User, X } from "lucide-react";
import { Logo } from "./Logo";
import { SearchOverlay } from "./SearchOverlay";
import { useCart } from "@/components/cart/CartProvider";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/cn";
import { postJson } from "@/lib/http";

// `user` and `cartCount` are still accepted so older pages keep compiling, but both are ignored:
// the header now reads the real login session and the real cart.
export function Header(_props: { user?: { name: string }; cartCount?: number }) {
  void _props;
  const path = usePathname();
  const router = useRouter();
  const { count } = useCart();
  const [me, setMe] = useState<{ name: string } | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const isActive = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  useEffect(() => {
    let alive = true;
    fetch("/api/auth/me", { cache: "no-store" }).then((r) => r.json()).then((d) => { if (alive) setMe(d.user); }).catch(() => {});
    return () => { alive = false; };
  }, [path]);

  const logout = async () => {
    await postJson("/api/auth/logout");
    setMe(null);
    router.push("/");
    router.refresh();
  };

  return (
    <header className="relative flex h-[90px] items-center justify-between border-b-2 border-gray-300 bg-white px-6 shadow-sm lg:pl-[190px] lg:pr-[46px]">
      <Logo />
      <nav className="hidden gap-9 text-[14.5px] font-medium text-gray-800 lg:flex" aria-label="Main">
        {siteConfig.nav.map((l) => (
          <Link key={l.href} href={l.href} className={cn("relative py-1.5", isActive(l.href) && "text-brand after:absolute after:-bottom-1.5 after:-left-1.5 after:-right-1.5 after:h-0.5 after:bg-brand")}>
            {l.label}
          </Link>
        ))}
      </nav>

      <div className="flex items-center gap-[22px]">
        <button type="button" onClick={() => setSearchOpen(true)} aria-label="Search"><Search className="h-[19px] w-[19px]" /></button>
        <Link href="/cart" aria-label={`Cart, ${count} items`} className="relative">
          <ShoppingCart className="h-[19px] w-[19px]" />
          {count > 0 && <span className="absolute -right-2.5 -top-2.5 grid h-[17px] min-w-[17px] place-items-center rounded-full bg-brand px-1 text-[10px] font-semibold text-white">{count}</span>}
        </Link>
        {me ? (
          <div className="flex items-center gap-3 text-sm font-medium">
            <Link href="/account" className="flex items-center gap-2"><span className="grid h-7 w-7 place-items-center rounded-full bg-brand font-display text-[11px] font-bold text-white">{me.name[0]?.toUpperCase()}</span><span className="hidden max-w-[110px] truncate sm:block">{me.name}</span></Link>
            <button type="button" onClick={logout} className="text-xs font-semibold text-gray-500">Logout</button>
          </div>
        ) : <Button href="/login" size="sm" className="h-10 rounded-full px-5" icon={<User className="h-3.5 w-3.5" />}>Login</Button>}
        <button type="button" onClick={() => setMenuOpen((o) => !o)} aria-label="Menu" aria-expanded={menuOpen} className="lg:hidden">
          {menuOpen ? <X className="h-[22px] w-[22px]" /> : <Menu className="h-[22px] w-[22px]" />}
        </button>
      </div>

      {menuOpen && (
        <nav aria-label="Mobile" className="absolute inset-x-0 top-full z-40 border-b border-gray-200 bg-white px-6 py-2 shadow-lg lg:hidden">
          {siteConfig.nav.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setMenuOpen(false)} className={cn("block border-b border-gray-100 py-3.5 text-[15px] font-medium last:border-0", isActive(l.href) ? "text-brand" : "text-gray-800")}>{l.label}</Link>
          ))}
        </nav>
      )}
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}

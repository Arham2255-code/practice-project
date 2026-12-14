import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";

type Props = {
  title?: string;
  subtitle?: string;
  footer?: string;
  compact?: boolean;   // small logo, content starts near the top (registration)
  hideLogo?: boolean;  // card-only screens (welcome, access required)
  children: React.ReactNode;
};

/** Blue gradient page used by every sign-in / sign-up screen. */
export function AuthShell({ title, subtitle, footer, compact = false, hideLogo = false, children }: Props) {
  return (
    <main
      className={cn(
        "flex min-h-screen flex-col items-center bg-gradient-to-br from-[#1b4f8a] via-[#1a4a80] to-[#12396a] px-4 py-12 text-white",
        compact ? "justify-start" : "justify-center",
      )}
    >
      {!hideLogo && (
        <Link href="/" aria-label="AminomaxPro home">
          <Image src="/images/logo.png" alt="AminomaxPro" width={260} height={87} priority className={compact ? "h-[34px] w-auto" : "h-[62px] w-auto"} />
        </Link>
      )}
      {title && <h1 className={cn("text-center font-bold", compact ? "mt-9 text-[22px]" : "mt-[72px] text-2xl")}>{title}</h1>}
      {subtitle && <p className="mt-2 text-center text-[13px] text-white/80">{subtitle}</p>}
      <div className={cn("flex w-full flex-col items-center", (title || !hideLogo) && "mt-6")}>{children}</div>
      {footer && <p className="mt-6 text-center text-xs text-white/70">{footer}</p>}
    </main>
  );
}

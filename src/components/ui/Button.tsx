
import Link from "next/link";
import { cn } from "@/lib/cn";

const variants = {
  primary: "bg-brand-dark text-white",
  dark: "bg-navy text-white",
  outline: "border-[1.5px] border-navy bg-white text-navy",
  glass: "border border-white/35 bg-white/10 text-white",
  outlineBrand: "border-[1.5px] border-brand bg-white text-brand",
} as const;
const sizes = {
  sm: "h-9 rounded-lg px-4 text-[13px]",
  md: "h-12 rounded-xl px-6 text-sm",
  lg: "h-14 rounded-xl px-8 text-base",
} as const;

type Props = {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  icon?: React.ReactNode;
  href?: string;
  className?: string;
  children: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className">;

export function Button({ variant = "primary", size = "md", icon, href, className, children, ...rest }: Props) {
  const cls = cn(
    "inline-flex items-center justify-center gap-2 font-display font-semibold transition-transform hover:-translate-y-px focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500",
    variants[variant], sizes[size], className,
  );
  if (href) return <Link href={href} className={cls}>{icon}{children}</Link>;
  return <button className={cls} {...rest}>{icon}{children}</button>;
}

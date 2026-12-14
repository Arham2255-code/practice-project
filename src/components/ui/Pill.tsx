import { cn } from "@/lib/cn";

/** Small rounded label: hero badge, size chips, purity tag, "Subscriber-Only Access". */
export function Pill({ className, children }: { className?: string; children: React.ReactNode }) {
  return <span className={cn("inline-flex items-center gap-2 rounded-full", className)}>{children}</span>;
}
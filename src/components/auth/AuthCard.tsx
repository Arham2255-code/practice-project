import { cn } from "@/lib/cn";

/** White card that sits on the blue auth background. */
export function AuthCard({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("w-full rounded-2xl bg-white p-6 text-ink shadow-2xl", className)}>{children}</div>;
}

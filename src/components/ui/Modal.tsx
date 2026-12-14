"use client";
import { cn } from "@/lib/cn";

type Props = { open: boolean; labelledBy: string; className?: string; children: React.ReactNode };

/** Generic modal shell. Age gate, checkout, order confirmed, unlock protocols all reuse it. */
export function Modal({ open, labelledBy, className, children }: Props) {
  if (!open) return null;
  return (
    <div role="dialog" aria-modal="true" aria-labelledby={labelledBy} className="fixed inset-0 z-50 grid place-items-center overflow-auto bg-[#061830]/80 p-4 backdrop-blur-md">
      <div className={cn("w-full rounded-3xl bg-white", className)}>{children}</div>
    </div>
  );
}
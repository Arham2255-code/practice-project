"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";

type Props = { page: number; pageCount: number; onChange: (page: number) => void };
const box = "grid h-9 w-9 place-items-center rounded-lg border border-gray-200 bg-white text-[13px] font-medium text-ink disabled:text-gray-300";

export function Pagination({ page, pageCount, onChange }: Props) {
  if (pageCount <= 1) return null;
  return (
    <nav aria-label="Pagination" className="mt-12 flex justify-center gap-2.5">
      <button className={box} disabled={page === 1} onClick={() => onChange(page - 1)} aria-label="Previous page"><ChevronLeft className="h-4 w-4" /></button>
      {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
        <button key={n} onClick={() => onChange(n)} aria-current={n === page ? "page" : undefined} className={cn(box, n === page && "border-brand-dark bg-brand-dark text-white")}>{n}</button>
      ))}
      <button className={box} disabled={page === pageCount} onClick={() => onChange(page + 1)} aria-label="Next page"><ChevronRight className="h-4 w-4" /></button>
    </nav>
  );
}
import { ChevronDown, Download, Lock } from "lucide-react";
import type { Stack } from "@/data/protocols";

type Props = { stacks: Stack[]; unlocked: boolean; onUnlock: () => void; emptyText: string };

export function StackList({ stacks, unlocked, onUnlock, emptyText }: Props) {
  if (stacks.length === 0) return <p className="rounded-2xl border border-dashed border-white/20 p-10 text-center text-sm text-white/60">{emptyText}</p>;

  return (
    <ul className="space-y-3">
      {stacks.map((s) => {
        const canRead = unlocked || s.free;
        return (
          <li key={s.id}>
            <details className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]">
              <summary className="flex cursor-pointer list-none flex-wrap items-center gap-3 px-5 py-4 [&::-webkit-details-marker]:hidden">
                <div className="min-w-[200px] flex-1">
                  <p className="font-display text-[15px] font-bold">{s.title}</p>
                  <p className="text-xs text-white/50">{s.compounds.length} compounds in this stack</p>
                </div>
                <span className="rounded-full bg-white/10 px-2.5 py-1 text-[11px]">{s.category}</span>
                {canRead ? <span className="rounded-full bg-emerald-400/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">{s.free ? "Free" : "Unlocked"}</span>
                  : <span className="flex items-center gap-1.5 rounded-full bg-rose-400/15 px-2.5 py-1 text-[11px] font-semibold text-rose-300"><Lock className="h-3 w-3" />Locked</span>}
                <ChevronDown className="h-4 w-4 text-white/50 transition-transform group-open:rotate-180" aria-hidden />
              </summary>
              <div className="border-t border-white/10 px-5 py-5">
                {s.summary && <p className="mb-4 text-sm leading-relaxed text-white/70">{s.summary}</p>}
                {canRead ? (
                  <>
                    <ul className="space-y-2.5">
                      {s.compounds.map((c) => <li key={c.name} className="rounded-xl bg-white/[0.05] p-3.5 text-sm"><b>{c.name}</b>{c.detail && <span className="mt-1 block text-xs text-white/60">{c.detail}</span>}</li>)}
                    </ul>
                    {s.pdfUrl && <a href={s.pdfUrl} className="mt-4 inline-flex h-9 items-center gap-2 rounded-lg bg-brand-dark px-4 text-xs font-semibold"><Download className="h-3.5 w-3.5" />Download PDF</a>}
                  </>
                ) : (
                  <button type="button" onClick={onUnlock} className="flex h-10 items-center gap-2 rounded-xl bg-brand-dark px-5 text-[13px] font-semibold"><Lock className="h-3.5 w-3.5" />Unlock this protocol</button>
                )}
              </div>
            </details>
          </li>
        );
      })}
    </ul>
  );
}

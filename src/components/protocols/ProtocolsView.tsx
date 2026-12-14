"use client";
import { Crown, Eye, TriangleAlert } from "lucide-react";
import { useMemo, useState } from "react";
import { Container } from "@/components/ui/Container";
import { protocolsContent as c, stacks } from "@/data/protocols";
import heroImage from "@/assets/heroes/protocols.jpg";
import { cn } from "@/lib/cn";
import { StackList } from "./StackList";
import { UnlockModal } from "./UnlockModal";

export function ProtocolsView() {
  const [modalOpen, setModalOpen] = useState(false);
  const [unlocked] = useState(false); // becomes true for subscribers once login + backend exist
  const [category, setCategory] = useState("All");
  const categories = useMemo(() => ["All", ...Array.from(new Set(stacks.map((s) => s.category)))], []);
  const shown = category === "All" ? stacks : stacks.filter((s) => s.category === category);

  return (
    <>
      <section className="relative overflow-hidden px-6 py-20 text-center text-white" style={{ backgroundImage: `url(${heroImage.src})`, backgroundSize: "cover", backgroundPosition: "center" }}>
        <div className="absolute inset-0 bg-[#061830]/80" aria-hidden />
        <div className="relative mx-auto max-w-[720px]">
          {c.badge && <p className="mx-auto mb-5 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1.5 font-display text-xs font-semibold">{c.badge}</p>}
          <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl">{c.title}</h1>
          {c.subtitle && <p className="mt-5 text-lg leading-relaxed text-white/80">{c.subtitle}</p>}
          <p className="mt-4 flex items-center justify-center gap-2 text-[13px] text-amber-300"><TriangleAlert className="h-3.5 w-3.5" />{c.disclaimer}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={() => setModalOpen(true)} className="inline-flex h-12 items-center gap-2 rounded-xl bg-brand-dark px-7 text-sm font-semibold"><Crown className="h-4 w-4" />{c.primaryCta}</button>
            <a href="#library" className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-7 text-sm font-semibold"><Eye className="h-4 w-4" />{c.secondaryCta}</a>
          </div>
        </div>
      </section>

      <section id="library" className="scroll-mt-4 bg-[#08172b] py-16 text-white">
        <Container className="max-w-[1000px]">
          <h2 className="mb-6 text-3xl font-extrabold tracking-tight">{c.libraryTitle}</h2>
          {categories.length > 2 && (
            <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label="Filter protocols">
              {categories.map((x) => (
                <button key={x} role="tab" aria-selected={category === x} onClick={() => setCategory(x)} className={cn("rounded-full px-4 py-1.5 text-xs font-semibold", category === x ? "bg-brand-dark" : "bg-white/10 text-white/70")}>{x}</button>
              ))}
            </div>
          )}
          <StackList stacks={shown} unlocked={unlocked} onUnlock={() => setModalOpen(true)} emptyText={c.emptyText} />
        </Container>
      </section>

      <UnlockModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}

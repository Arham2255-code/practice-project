import { FileText, type LucideIcon } from "lucide-react";
import type { StaticImageData } from "next/image";
import { Pill } from "@/components/ui/Pill";

type Props = { title: string; subtitle?: string; badge?: string; badgeIcon?: LucideIcon; eyebrow?: string; image?: StaticImageData };

/** Centered page banner. Plain blue by default, or over a photo when `image` is given. */
export function CenteredHero({ title, subtitle, badge, badgeIcon: BadgeIcon = FileText, eyebrow, image }: Props) {
  return (
    <section
      className="relative overflow-hidden bg-brand px-6 py-14 text-center text-white"
      style={image ? { backgroundImage: `url(${image.src})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}
    >
      {image && <div className="absolute inset-0 bg-[#17457f]/80" aria-hidden />}
      <div className="relative">
        {badge && (
          <span className="mb-4 inline-flex h-[30px] items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 font-display text-xs font-semibold tracking-wide">
            <BadgeIcon className="h-3 w-3" />{badge}
          </span>
        )}
        {eyebrow && <p className="mb-3 font-display text-sm font-semibold tracking-[0.15em] text-sky-300">{eyebrow}</p>}
        <h1 className={image ? "text-4xl font-extrabold leading-tight tracking-tight sm:text-[44px]" : "text-4xl font-bold tracking-tight"}>{title}</h1>
        {subtitle && <p className="mx-auto mt-4 max-w-[560px] text-[17px] leading-relaxed text-white/85">{subtitle}</p>}
      </div>
    </section>
  );
}

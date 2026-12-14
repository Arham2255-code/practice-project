import { cn } from "@/lib/cn";

type Props = { eyebrow?: string; title: React.ReactNode; align?: "left" | "center"; className?: string; titleClassName?: string };

export function SectionHeading({ eyebrow, title, align = "left", className, titleClassName }: Props) {
  return (
    <div className={cn(align === "center" && "text-center", className)}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className={cn("mt-2 font-extrabold tracking-tight", titleClassName)}>{title}</h2>
    </div>
  );
}
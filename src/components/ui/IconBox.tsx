import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

const sizes = { sm: "h-9 w-9 rounded-lg [&>svg]:h-4 [&>svg]:w-4", md: "h-10 w-10 rounded-[10px] [&>svg]:h-[18px] [&>svg]:w-[18px]", lg: "h-12 w-12 rounded-xl [&>svg]:h-5 [&>svg]:w-5" } as const;

/** Rounded square holding an icon (feature cards, categories, COA card...). */
export function IconBox({ icon: Icon, size = "md", className }: { icon: LucideIcon; size?: keyof typeof sizes; className?: string }) {
  return (
    <span className={cn("grid shrink-0 place-items-center bg-line text-brand", sizes[size], className)}>
      <Icon aria-hidden />
    </span>
  );
}
import { cn } from "@/lib/cn";

type Props = { title?: string; subtitle?: string; action?: React.ReactNode; className?: string; children: React.ReactNode };

/** White rounded panel with a heading, used by every account page. */
export function AccountPanel({ title, subtitle, action, className, children }: Props) {
  return (
    <section className={cn("rounded-2xl border border-gray-200 bg-white p-6 sm:p-8", className)}>
      {(title || action) && (
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            {title && <h1 className="text-xl font-bold">{title}</h1>}
            {subtitle && <p className="mt-1 text-[13px] text-gray-400">{subtitle}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

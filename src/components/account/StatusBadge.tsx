import { cn } from "@/lib/cn";
import type { OrderStatus } from "@/lib/account";

const styles: Record<OrderStatus, string> = {
  delivered: "border-green-200 bg-green-50 text-green-700",
  shipped: "border-line bg-ice text-brand",
  processing: "border-amber-200 bg-amber-50 text-amber-700",
  cancelled: "border-red-200 bg-red-50 text-red-600",
};

export function StatusBadge({ status }: { status: OrderStatus }) {
  return <span className={cn("rounded-full border px-2.5 py-0.5 text-[11px] font-semibold", styles[status])}>{status}</span>;
}

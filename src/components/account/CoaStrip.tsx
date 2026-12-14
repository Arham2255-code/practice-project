import { CircleCheck, Download, FileText } from "lucide-react";
import { fmtDate } from "@/lib/account";

type Props = { sku: string; purity: string; tested: string };

/** "Certificate of Analysis" row with a download button (orders and order detail). */
export function CoaStrip({ sku, purity, tested }: Props) {
  return (
    <div className="flex flex-wrap items-center gap-3 border-t border-line bg-[#e8f1fa] px-4 py-3">
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-red-50 text-red-500"><FileText className="h-4 w-4" /></span>
      <div className="min-w-[200px] flex-1">
        <p className="text-xs font-bold">Certificate of Analysis</p>
        <p className="flex flex-wrap items-center gap-x-2 text-[11px] text-gray-500">
          <span className="font-mono">{sku}</span><span>·</span>
          <span>Purity: <b className="text-green-600">{purity}</b></span><span>·</span>
          <span>Tested: {fmtDate(tested)}</span><span>·</span>
          <span className="flex items-center gap-1 font-semibold text-green-600"><CircleCheck className="h-3 w-3" />All Tests Passed</span>
        </p>
      </div>
      {/* The PDF files will be linked here once the backend serves them. */}
      <button type="button" className="inline-flex h-9 items-center gap-2 rounded-lg bg-brand-dark px-4 text-xs font-semibold text-white"><Download className="h-3.5 w-3.5" />Download COA</button>
    </div>
  );
}

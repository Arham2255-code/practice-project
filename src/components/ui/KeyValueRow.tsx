/** "Label ........ Value" row: COA card, product specs, order summary, account details. */
export function KeyValueRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex justify-between border-b border-[#dbe4ef] py-[13px] text-[12.5px] text-[#586578] last:border-0">
      <span>{label}</span><b className="font-semibold text-ink">{value}</b>
    </div>
  );
}
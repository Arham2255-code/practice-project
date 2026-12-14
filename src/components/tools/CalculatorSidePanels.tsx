import { conversionsTitle, instructionSteps, instructionsTitle, referenceTable, unitConversions } from "@/data/calculator";

const panel = "rounded-2xl border border-sky-200 bg-[#f0f6fd] p-6";

/** Reference table, instructions and conversions. Each panel shows only when the client supplied content. */
export function CalculatorSidePanels() {
  return (
    <div className="space-y-6">
      {referenceTable && (
        <section className={panel}>
          <h2 className="text-base font-bold">{referenceTable.title}</h2>
          {referenceTable.note && <p className="mt-1 text-xs text-gray-400">{referenceTable.note}</p>}
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[420px] text-left text-xs">
              <thead><tr className="text-gray-500">{referenceTable.columns.map((c) => <th key={c} className="px-2 py-2 font-medium">{c}</th>)}</tr></thead>
              <tbody>{referenceTable.rows.map((r, i) => <tr key={i} className="odd:bg-white/60">{r.map((cell, j) => <td key={j} className="px-2 py-2.5 first:font-bold">{cell}</td>)}</tr>)}</tbody>
            </table>
          </div>
        </section>
      )}
      {instructionSteps.length > 0 && (
        <section className={panel}>
          <h2 className="mb-4 text-base font-bold">{instructionsTitle}</h2>
          <ol className="space-y-3.5">
            {instructionSteps.map((s, i) => <li key={i} className="flex gap-3 text-sm text-gray-600"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ice text-[11px] font-bold text-brand">{i + 1}</span>{s}</li>)}
          </ol>
        </section>
      )}
      {unitConversions.length > 0 && (
        <section className={panel}>
          <h2 className="mb-4 text-base font-bold">{conversionsTitle}</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {unitConversions.map((u) => <p key={u.from} className="rounded-lg bg-white px-4 py-2.5 text-xs"><b>{u.from}</b> <span className="text-gray-400">→</span> <span className="font-semibold text-brand">{u.to}</span></p>)}
          </div>
        </section>
      )}
    </div>
  );
}

type Props = { title?: string; rows: [string, string][] };

/** Striped "label ... value" table (product specifications). */
export function SpecsTable({ title = "Product Specifications", rows }: Props) {
  return (
    <section>
      <h2 className="mb-3 font-display text-[15px] font-bold">{title}</h2>
      <dl className="overflow-hidden rounded-xl border border-gray-200">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-4 px-4 py-3 text-[13px] odd:bg-white even:bg-[#f7f8fa]">
            <dt className="text-gray-500">{label}</dt>
            <dd className="text-right font-semibold text-ink">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
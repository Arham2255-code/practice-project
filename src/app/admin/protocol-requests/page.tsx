import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminProtocolRequestsPage() {
  const rows = await db.protocolRequest.findMany({ orderBy: { createdAt: "desc" } });
  if (rows.length === 0) return <p className="text-sm text-mute">No requests yet.</p>;
  return (
    <ul className="space-y-3">
      {rows.map((r) => (
        <li key={r.id} className="rounded-2xl border border-gray-200 bg-white p-4 text-sm">
          <b>{r.name}</b> · <a className="text-brand" href={`mailto:${r.email}`}>{r.email}</a>{r.org ? ` · ${r.org}` : ""} · {r.plan}
          <span className="ml-2 text-xs text-gray-400">{r.createdAt.toLocaleString("en-US", { timeZone: "UTC" })} UTC</span>
        </li>
      ))}
    </ul>
  );
}

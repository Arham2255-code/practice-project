import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminSubscribersPage() {
  const rows = await db.subscriber.findMany({ orderBy: { createdAt: "desc" } });
  if (rows.length === 0) return <p className="text-sm text-mute">No subscribers yet.</p>;
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5">
      <p className="mb-3 text-xs text-gray-400">{rows.length} subscribers</p>
      <ul className="columns-1 gap-6 text-sm sm:columns-2">{rows.map((s) => <li key={s.id} className="break-all py-0.5">{s.email}</li>)}</ul>
    </div>
  );
}

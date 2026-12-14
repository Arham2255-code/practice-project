import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminMessagesPage() {
  const rows = await db.contactMessage.findMany({ orderBy: { createdAt: "desc" } });
  if (rows.length === 0) return <p className="text-sm text-mute">No messages yet.</p>;
  return (
    <ul className="space-y-4">
      {rows.map((m) => (
        <li key={m.id} className="rounded-2xl border border-gray-200 bg-white p-5">
          <p className="text-sm font-bold">{m.subject} <span className="font-normal text-gray-400">· {m.createdAt.toLocaleString("en-US", { timeZone: "UTC" })} UTC</span></p>
          <p className="text-xs text-gray-500">{m.name} · <a className="text-brand" href={`mailto:${m.email}`}>{m.email}</a>{m.institution ? ` · ${m.institution}` : ""}</p>
          <p className="mt-2 whitespace-pre-wrap text-sm text-gray-700">{m.message}</p>
        </li>
      ))}
    </ul>
  );
}

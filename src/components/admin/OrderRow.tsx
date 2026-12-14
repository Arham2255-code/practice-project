"use client";
import { useState } from "react";
import { requestJson } from "@/lib/http";

type Props = { number: string; status: string; paymentStatus: string; tracking: string };
const select = "h-9 rounded-lg border border-gray-200 bg-white px-2 text-xs";

/** Status / payment / tracking controls for one order. */
export function OrderRow({ number, status: s0, paymentStatus: p0, tracking: t0 }: Props) {
  const [status, setStatus] = useState(s0);
  const [pay, setPay] = useState(p0);
  const [tracking, setTracking] = useState(t0);
  const [msg, setMsg] = useState("");

  const save = async () => {
    setMsg("Saving...");
    const r = await requestJson("PATCH", `/api/admin/orders/${number}`, { status, paymentStatus: pay, tracking });
    setMsg(r.ok ? "Saved" : r.data.error ?? "Error");
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <select aria-label="Status" value={status} onChange={(e) => setStatus(e.target.value)} className={select}>{["processing", "shipped", "delivered", "cancelled"].map((v) => <option key={v}>{v}</option>)}</select>
      <select aria-label="Payment" value={pay} onChange={(e) => setPay(e.target.value)} className={select}>{["unpaid", "paid", "refunded"].map((v) => <option key={v}>{v}</option>)}</select>
      <input aria-label="Tracking number" value={tracking} onChange={(e) => setTracking(e.target.value)} placeholder="Tracking #" className={`${select} w-36`} />
      <button type="button" onClick={save} className="h-9 rounded-lg bg-brand-dark px-4 text-xs font-semibold text-white">Save</button>
      {msg && <span role="status" className="text-xs text-gray-500">{msg}</span>}
    </div>
  );
}

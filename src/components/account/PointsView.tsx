"use client";
import { CirclePlus, FlaskConical, Info, Minus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { initialPoints, pointsHistorySeed, rewards, tier, type PointsEntry } from "@/data/account";
import { cn } from "@/lib/cn";
import { fmtDate } from "@/lib/account";
import { AccountPanel } from "./AccountPanel";

const panel = "rounded-2xl border border-gray-200 bg-white p-6 sm:p-8";

export function PointsView() {
  const [balance, setBalance] = useState(initialPoints);
  const [history, setHistory] = useState<PointsEntry[]>(pointsHistorySeed);

  const redeem = (title: string, cost: number) => {
    if (balance < cost) return;
    setBalance(balance - cost);
    setHistory([{ id: `p-${Date.now()}`, text: `Redeemed: ${title}`, date: new Date().toISOString().slice(0, 10), points: -cost }, ...history]);
  };
  const toNext = Math.max(0, tier.nextAt - balance);

  return (
    <>
      <section className={panel}>
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[13px] text-gray-400">Available Points</p>
            <p className="font-display text-5xl font-extrabold">{balance.toLocaleString("en-US")}</p>
            <p className="mt-1 text-[11px] text-gray-400">≈ ${(balance / 100).toFixed(2)} value • 100 pts = $1</p>
          </div>
          <span className="grid h-14 w-14 place-items-center rounded-full bg-gray-100 text-gray-500"><FlaskConical className="h-5 w-5" /></span>
        </div>
        <p className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1 text-[11px] font-semibold text-gray-600"><FlaskConical className="h-3 w-3" />{tier.current}</p>
        <div className="mt-4">
          <p className="flex justify-between text-[11px] text-gray-400"><span>{balance} pts</span><span>{tier.nextAt.toLocaleString("en-US")} pts for {tier.next}</span></p>
          <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-gray-100"><div className="h-full rounded-full bg-brand" style={{ width: `${Math.min(100, (balance / tier.nextAt) * 100)}%` }} /></div>
          <p className="mt-1.5 text-[11px] text-gray-400">{toNext > 0 ? `${toNext} more points to reach ${tier.next}` : `You have reached ${tier.next}`}</p>
        </div>
      </section>

      <AccountPanel className={panel} title="Redeem Points">
        <div className="grid gap-4 sm:grid-cols-2">
          {rewards.map(({ id, title, cost, icon: Icon }) => {
            const can = balance >= cost;
            return (
              <div key={id} className={cn("rounded-2xl border p-5", can ? "border-line bg-ice" : "border-gray-100 bg-[#fbfcfd] text-gray-400")}>
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-white text-brand"><Icon className="h-4 w-4" /></span>
                <p className={cn("mt-4 text-sm font-bold", can ? "text-ink" : "text-gray-500")}>{title}</p>
                <p className="text-[11px]">{cost.toLocaleString("en-US")} points</p>
                <button type="button" disabled={!can} onClick={() => redeem(title, cost)} className={cn("mt-4 h-9 w-full rounded-lg text-xs font-semibold", can ? "bg-brand-dark text-white" : "bg-gray-100 text-gray-300")}>
                  {can ? "Redeem" : `Need ${(cost - balance).toLocaleString("en-US")} more`}
                </button>
              </div>
            );
          })}
        </div>
      </AccountPanel>

      <AccountPanel className={panel} title="Points History">
        <ul>
          {history.map((e) => (
            <li key={e.id} className="flex items-center gap-4 border-b border-gray-100 py-3.5 last:border-0">
              <span className={cn("grid h-7 w-7 place-items-center rounded-lg", e.points > 0 ? "bg-green-50 text-green-500" : "bg-red-50 text-red-500")}>{e.points > 0 ? <CirclePlus className="h-4 w-4" /> : <Minus className="h-4 w-4" />}</span>
              <div className="flex-1"><p className="text-sm">{e.text}</p><p className="text-[11px] text-gray-400">{fmtDate(e.date, "short")}</p></div>
              <span className={cn("text-sm font-bold", e.points > 0 ? "text-green-600" : "text-red-500")}>{e.points > 0 ? "+" : ""}{e.points} pts</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 flex gap-2.5 rounded-xl border border-line bg-ice p-3.5 text-xs text-[#586578]"><Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" /><span>Earn <b>1 point per $1 spent</b>. Redeem at <b>100 pts = $1</b> off your next order. Points are credited after your order is delivered.</span></p>
      </AccountPanel>

      <div className="text-center"><Link href="/shop" className="inline-flex h-11 items-center gap-2 rounded-xl bg-brand-dark px-6 text-[13px] font-semibold text-white"><FlaskConical className="h-3.5 w-3.5" />Shop to Earn More Points</Link></div>
    </>
  );
}

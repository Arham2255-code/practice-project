import { AlarmClock, Siren } from "lucide-react";
import type { PolicyNotice as Notice } from "@/data/policies/types";

const tones = {
  warning: { box: "border-yellow-200 bg-[#fffbe6]", icon: "bg-amber-400", title: "text-[#a3470a]", body: "text-[#b4540a]", Icon: AlarmClock },
  danger: { box: "border-red-200 bg-[#fff1f1]", icon: "bg-red-500", title: "text-red-700", body: "text-red-600", Icon: Siren },
} as const;

export function PolicyNotice({ notice }: { notice: Notice }) {
  const t = tones[notice.tone];
  return (
    <section className={`flex gap-4 rounded-2xl border-2 p-6 ${t.box}`}>
      <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl text-white ${t.icon}`}><t.Icon className="h-[18px] w-[18px]" /></span>
      <div>
        <h2 className={`text-base font-bold ${t.title}`}>{notice.title}</h2>
        <p className={`mt-1.5 text-sm leading-relaxed ${t.body}`}>
          {notice.body.split("**").map((part, i) => (i % 2 ? <b key={i}>{part}</b> : part))}
        </p>
      </div>
    </section>
  );
}

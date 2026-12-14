import { contactFaq, contactInfo } from "@/data/contact";

export function ContactInfo() {
  return (
    <div className="space-y-4">
      {contactInfo.map(({ icon: Icon, title, lines }) => (
        <div key={title} className="flex gap-4 rounded-xl border border-line bg-ice px-6 py-5">
          <Icon className="mt-0.5 h-[18px] w-[18px] shrink-0 text-brand" aria-hidden />
          <div>
            <h3 className="text-sm font-bold">{title}</h3>
            {lines.map((l) => <p key={l} className="text-sm leading-snug text-[#586578]">{l}</p>)}
          </div>
        </div>
      ))}

      <section className="rounded-2xl border border-line bg-ice p-6">
        <h3 className="mb-4 text-base font-bold">Frequently Asked Questions</h3>
        <div className="space-y-4">
          {contactFaq.map((f) => (
            <div key={f.q}>
              <h4 className="text-sm font-bold">{f.q}</h4>
              <p className="mt-1 text-[13px] leading-snug text-[#586578]">{f.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

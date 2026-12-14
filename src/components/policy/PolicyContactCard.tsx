import { Mail } from "lucide-react";

type Props = { title?: string; text: string; email: string };

export function PolicyContactCard({ title = "Contact Us", text, email }: Props) {
  return (
    <section className="rounded-2xl bg-navy px-6 py-8 text-center text-white">
      <span className="mx-auto mb-3.5 grid h-11 w-11 place-items-center rounded-xl bg-white/10"><Mail className="h-[18px] w-[18px]" /></span>
      <h2 className="text-lg font-bold">{title}</h2>
      <p className="mx-auto mb-5 mt-2 max-w-[520px] text-sm text-[#a9b8cc]">{text}</p>
      <a href={`mailto:${email}`} className="inline-flex h-[42px] items-center gap-2 rounded-xl bg-brand-dark px-6 text-[13px] font-semibold">
        <Mail className="h-3.5 w-3.5" />{email}
      </a>
    </section>
  );
}

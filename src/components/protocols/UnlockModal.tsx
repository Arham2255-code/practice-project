"use client";
import { CircleCheck, Check, Lock, LockOpen, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { FormField, inputClass } from "@/components/ui/FormField";
import { Modal } from "@/components/ui/Modal";
import { unlockBenefits, unlockPlans } from "@/data/protocols";
import { postJson } from "@/lib/http";

type Props = { open: boolean; onClose: () => void };

const field = `${inputClass} h-[42px]`;

export function UnlockModal({ open, onClose }: Props) {
  const [sent, setSent] = useState<{ email: string } | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const close = () => { onClose(); setSent(null); setError(""); };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy) return;
    const f = new FormData(e.currentTarget);
    setBusy(true); setError("");
    const r = await postJson("/api/protocol-requests", { name: f.get("name"), email: f.get("email"), org: f.get("org"), plan: f.get("plan") });
    setBusy(false);
    if (!r.ok) return setError(r.data.error ?? "Could not send your request. Please try again.");
    setSent({ email: String(f.get("email")) });
  };

  return (
    <Modal open={open} labelledBy="unlock-title" className="max-w-[440px] overflow-hidden">
      <div className="flex items-start justify-between bg-navy px-6 py-5 text-white">
        <div>
          <h2 id="unlock-title" className="flex items-center gap-2.5 text-lg font-bold"><LockOpen className="h-4 w-4 text-sky-400" />{sent ? "Request Received" : "Unlock Research Protocols"}</h2>
          {!sent && <p className="mt-1 text-xs text-white/70">Annual Access — <span className="text-sky-400">$30/year</span></p>}
        </div>
        <button type="button" onClick={close} aria-label="Close" className="text-white/80"><X className="h-4 w-4" /></button>
      </div>

      {sent ? (
        <div className="space-y-4 p-8 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-green-50 text-green-600"><CircleCheck className="h-7 w-7" /></span>
          <h3 className="text-xl font-bold">Request Received!</h3>
          <p className="text-sm text-gray-500">Thank you. Our team will contact you at <b className="break-all text-ink">{sent.email}</b> with the next steps.</p>
          <button type="button" onClick={close} className="h-11 w-full rounded-xl bg-navy text-sm font-semibold text-white">Close</button>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-4 p-6">
          <p className="text-sm leading-relaxed text-gray-500">Fill in your details below and our team will reach out with the next steps and access to the full protocol library.</p>
          <FormField label="Selected Plan" htmlFor="plan"><select id="plan" name="plan" className={field}>{unlockPlans.map((p) => <option key={p}>{p}</option>)}</select></FormField>
          <FormField label="Full Name" htmlFor="u-name" required><input id="u-name" name="name" required placeholder="Dr. Jane Smith" className={field} /></FormField>
          <FormField label="Email Address" htmlFor="u-email" required><input id="u-email" name="email" type="email" required placeholder="researcher@institution.edu" className={field} /></FormField>
          <FormField label="Institution / Organization" htmlFor="u-org"><input id="u-org" name="org" placeholder="University / Research Lab / Company" className={field} /></FormField>
          <div className="rounded-xl border border-line bg-ice p-4">
            <p className="mb-2 text-xs font-bold text-brand">What you get:</p>
            <ul className="space-y-1.5 text-xs text-gray-600">{unlockBenefits.map((b) => <li key={b} className="flex items-center gap-2"><Check className="h-3 w-3 text-brand" strokeWidth={3} />{b}</li>)}</ul>
          </div>
          {error && <p role="alert" className="text-xs font-medium text-red-600">{error}</p>}
          <button type="submit" disabled={busy} className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand-dark text-sm font-semibold text-white disabled:opacity-60"><Lock className="h-3.5 w-3.5" />{busy ? "Sending..." : "Request Access"}</button>
          <p className="text-center text-[11px] text-gray-400">By submitting, you agree to our <Link href="/terms" className="text-brand underline">Terms of Service</Link> and <Link href="/privacy" className="text-brand underline">Privacy Policy</Link>.</p>
        </form>
      )}
    </Modal>
  );
}

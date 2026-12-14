"use client";
import { ArrowLeft, ArrowRight, Check, Gift, UserPlus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { FormField, inputClass } from "@/components/ui/FormField";
import { institutionTypes } from "@/data/auth";
import { cn } from "@/lib/cn";
import { postJson } from "@/lib/http";
import { AuthCard } from "./AuthCard";
import { AuthShell } from "./AuthShell";
import { WelcomeCard } from "./WelcomeCard";

const MAX = 500;
const field = `${inputClass} h-[42px]`;

function Stepper({ step }: { step: 1 | 2 }) {
  const dot = (active: boolean, done: boolean, n: number) => (
    <span className={cn("grid h-7 w-7 place-items-center rounded-full text-xs font-bold", active || done ? "bg-white text-brand" : "bg-white/20 text-white/60")}>
      {done ? <Check className="h-3.5 w-3.5" /> : n}
    </span>
  );
  return (
    <ol className="mb-4 flex items-center gap-3 text-xs">
      <li className="flex items-center gap-2">{dot(step === 1, step === 2, 1)}<span className={step === 1 ? "text-white" : "text-white/90"}>Account Info</span></li>
      <li aria-hidden className={cn("h-px w-9", step === 2 ? "bg-white" : "bg-white/40")} />
      <li className="flex items-center gap-2">{dot(step === 2, false, 2)}<span className={step === 2 ? "text-white" : "text-white/50"}>Institution Info</span></li>
    </ol>
  );
}

export function RegisterFlow() {
  const [step, setStep] = useState<1 | 2 | "done">(1);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [account, setAccount] = useState({ name: "", email: "", password: "", confirm: "" });
  const [info, setInfo] = useState({ company: "", type: "", license: "", application: "", agree: false });

  const setA = (k: keyof typeof account) => (e: React.ChangeEvent<HTMLInputElement>) => setAccount((a) => ({ ...a, [k]: e.target.value }));

  const next = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (account.password.length < 8) return setError("Password must be at least 8 characters.");
    if (account.password !== account.confirm) return setError("Passwords do not match.");
    setError("");
    setStep(2);
  };

  const finish = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true); setError("");
    const r = await postJson<{ error?: string; couponCode?: string }>("/api/auth/register", {
      name: account.name, email: account.email, password: account.password,
      company: info.company, institutionType: info.type, license: info.license, application: info.application,
    });
    setBusy(false);
    if (!r.ok) return setError(r.data.error ?? "Registration failed. Please try again.");
    setCouponCode(r.data.couponCode ?? "");
    setStep("done");
  };

  if (step === "done") {
    return <AuthShell hideLogo><WelcomeCard name={account.name} email={account.email} code={couponCode} /></AuthShell>;
  }

  return (
    <AuthShell compact title="Research Institution Registration" subtitle="Provide your institution details to gain access">
      <p className="mb-4 flex items-center gap-2 rounded-xl bg-navy/80 px-4 py-2 text-xs font-medium">
        <Gift className="h-3.5 w-3.5 text-sky-300" />Register &amp; get a unique <b className="text-sky-500">10% off</b> coupon for your first order
      </p>
      <Stepper step={step} />

      <AuthCard className="max-w-[512px]">
        {step === 1 ? (
          <form onSubmit={next} className="space-y-3.5">
            <h2 className="text-base font-bold">Account Information</h2>
            <FormField label="Full Name" htmlFor="name" required><input id="name" required value={account.name} onChange={setA("name")} placeholder="Dr. Jane Smith" className={field} /></FormField>
            <FormField label="Email Address" htmlFor="email" required><input id="email" type="email" required value={account.email} onChange={setA("email")} placeholder="researcher@institution.edu" className={field} /></FormField>
            <div className="grid gap-3.5 sm:grid-cols-2">
              <FormField label="Password" htmlFor="password" required><input id="password" type="password" required value={account.password} onChange={setA("password")} placeholder="Min. 8 characters" className={field} /></FormField>
              <FormField label="Confirm Password" htmlFor="confirm" required><input id="confirm" type="password" required value={account.confirm} onChange={setA("confirm")} placeholder="Re-enter password" className={field} /></FormField>
            </div>
            {error && <p role="alert" className="text-xs font-medium text-red-600">{error}</p>}
            <Button type="submit" className="h-11 w-full rounded-xl text-[13px]">Continue to Institution Info <ArrowRight className="h-3.5 w-3.5" /></Button>
          </form>
        ) : (
          <form onSubmit={finish} className="space-y-3.5">
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => { setStep(1); setError(""); }} aria-label="Back to account info" className="grid h-8 w-8 place-items-center"><ArrowLeft className="h-4 w-4" /></button>
              <h2 className="text-base font-bold">Institution Information</h2>
            </div>
            <FormField label="Research Company / Institution Name" htmlFor="company" required>
              <input id="company" required value={info.company} onChange={(e) => setInfo({ ...info, company: e.target.value })} placeholder="e.g. BioTech Research Labs Inc." className={field} />
            </FormField>
            <FormField label="Institution Type" htmlFor="type" required>
              <select id="type" required value={info.type} onChange={(e) => setInfo({ ...info, type: e.target.value })} className={field}>
                <option value="" disabled>Select institution type...</option>
                {institutionTypes.map((t) => <option key={t}>{t}</option>)}
              </select>
            </FormField>
            <FormField label="Research License / Registration Number (optional)" htmlFor="license">
              <input id="license" value={info.license} onChange={(e) => setInfo({ ...info, license: e.target.value })} placeholder="e.g. DEA-123456 or IRB-2024-001" className={field} />
            </FormField>
            <FormField label="Intended Research Application" htmlFor="application" required>
              <textarea id="application" required rows={4} maxLength={MAX} value={info.application} onChange={(e) => setInfo({ ...info, application: e.target.value })} placeholder="Briefly describe your research purpose and how you intend to use these peptides..." className={`${inputClass} resize-none py-3`} />
              <p className="mt-1 text-right text-[11px] text-gray-400">{info.application.length}/{MAX}</p>
            </FormField>
            <label className="flex items-start gap-2.5 text-xs leading-relaxed text-gray-600">
              <input type="checkbox" required checked={info.agree} onChange={(e) => setInfo({ ...info, agree: e.target.checked })} className="mt-0.5 h-3.5 w-3.5 accent-[#1a4f8a]" />
              <span>I confirm that I am a verified researcher and agree that all products are for <b className="text-ink">research use only</b>, not for human consumption. I agree to the <Link href="/terms" className="text-brand underline">Terms of Service</Link> and <Link href="/privacy" className="text-brand underline">Privacy Policy</Link>.</span>
            </label>
            {error && <p role="alert" className="text-xs font-medium text-red-600">{error}</p>}
            <Button type="submit" disabled={busy} className="h-11 w-full rounded-xl text-[13px] disabled:opacity-60" icon={<UserPlus className="h-3.5 w-3.5" />}>{busy ? "Creating account..." : "Complete Registration"}</Button>
          </form>
        )}
        <p className="mt-4 border-t border-gray-100 pt-4 text-center text-[13px] text-gray-500">Already registered? <Link href="/login" className="font-semibold text-brand">Sign In</Link></p>
      </AuthCard>
    </AuthShell>
  );
}

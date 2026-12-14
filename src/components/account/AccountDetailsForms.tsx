"use client";
import { Circle, CircleCheck, Lock, Save } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { FormField, inputClass } from "@/components/ui/FormField";
import { postJson, requestJson } from "@/lib/http";
import { AccountPanel } from "./AccountPanel";

const field = `${inputClass} h-[42px]`;
type Initial = { firstName: string; lastName: string; email: string; phone: string; company: string; license: string };
type Status = { ok: boolean; text: string } | null;

export function AccountDetailsForms({ initial }: { initial: Initial }) {
  const [saved, setSaved] = useState<Status>(null);
  const [busy, setBusy] = useState(false);
  const [pw, setPw] = useState({ current: "", next: "", confirm: "" });
  const [pwStatus, setPwStatus] = useState<Status>(null);
  const longEnough = pw.next.length >= 8;
  const matches = pw.next.length > 0 && pw.next === pw.confirm;

  const saveProfile = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy) return;
    const f = new FormData(e.currentTarget);
    setBusy(true); setSaved(null);
    const r = await requestJson("PUT", "/api/account/profile", { firstName: f.get("firstName"), lastName: f.get("lastName"), email: f.get("email"), phone: f.get("phone"), company: f.get("company"), license: f.get("license") });
    setBusy(false);
    setSaved(r.ok ? { ok: true, text: "Changes saved." } : { ok: false, text: r.data.error ?? "Could not save your changes." });
  };

  const changePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwStatus(null);
    const r = await postJson("/api/account/password", { current: pw.current, next: pw.next });
    if (!r.ok) return setPwStatus({ ok: false, text: r.data.error ?? "Could not update the password." });
    setPw({ current: "", next: "", confirm: "" });
    setPwStatus({ ok: true, text: "Password updated." });
  };

  const rule = (ok: boolean, text: string) => (
    <li className={`flex items-center gap-2 text-xs ${ok ? "text-green-700" : "text-gray-500"}`}>{ok ? <CircleCheck className="h-3 w-3" /> : <Circle className="h-3 w-3" />}{text}</li>
  );

  return (
    <>
      <AccountPanel title="Account Details" subtitle="Your personal and contact information">
        <form onSubmit={saveProfile} onChange={() => setSaved(null)} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="First Name" htmlFor="first"><input id="first" name="firstName" required defaultValue={initial.firstName} autoComplete="given-name" className={field} /></FormField>
            <FormField label="Last Name" htmlFor="last"><input id="last" name="lastName" defaultValue={initial.lastName} placeholder="Doe" autoComplete="family-name" className={field} /></FormField>
            <FormField label="Email Address" htmlFor="acc-email"><input id="acc-email" name="email" type="email" required defaultValue={initial.email} autoComplete="email" className={field} /></FormField>
            <FormField label="Phone Number" htmlFor="acc-phone"><input id="acc-phone" name="phone" type="tel" defaultValue={initial.phone} placeholder="+1 (555) 000-0000" autoComplete="tel" className={field} /></FormField>
            <FormField label="Company / Institution" htmlFor="company"><input id="company" name="company" defaultValue={initial.company} placeholder="Research Lab" className={field} /></FormField>
            <FormField label="License / Registration No." htmlFor="license"><input id="license" name="license" defaultValue={initial.license} placeholder="DEA-123456" className={field} /></FormField>
          </div>
          <div className="flex items-center gap-4">
            <Button type="submit" disabled={busy} className="h-11 rounded-xl px-6 text-[13px] disabled:opacity-60" icon={<Save className="h-3.5 w-3.5" />}>{busy ? "Saving..." : "Save Changes"}</Button>
            {saved && <p role="status" className={`text-xs ${saved.ok ? "text-green-700" : "text-red-600"}`}>{saved.text}</p>}
          </div>
        </form>
      </AccountPanel>

      <AccountPanel title="Change Password" subtitle="Keep your account secure">
        <form onSubmit={changePassword} className="max-w-[420px] space-y-4">
          <FormField label="Current Password" htmlFor="pw-current"><input id="pw-current" type="password" autoComplete="current-password" required placeholder="Enter current password" value={pw.current} onChange={(e) => { setPw({ ...pw, current: e.target.value }); setPwStatus(null); }} className={field} /></FormField>
          <FormField label="New Password" htmlFor="pw-new"><input id="pw-new" type="password" autoComplete="new-password" required placeholder="Min. 8 characters" value={pw.next} onChange={(e) => setPw({ ...pw, next: e.target.value })} className={field} /></FormField>
          <FormField label="Confirm New Password" htmlFor="pw-confirm"><input id="pw-confirm" type="password" autoComplete="new-password" required placeholder="Re-enter new password" value={pw.confirm} onChange={(e) => setPw({ ...pw, confirm: e.target.value })} className={field} /></FormField>
          <ul className="space-y-1.5 rounded-xl border border-line bg-ice p-3.5">{rule(longEnough, "At least 8 characters")}{rule(matches, "Passwords match")}</ul>
          <div className="flex items-center gap-4">
            <Button type="submit" disabled={!longEnough || !matches || !pw.current} className="h-11 rounded-xl px-6 text-[13px] disabled:opacity-50" icon={<Lock className="h-3.5 w-3.5" />}>Update Password</Button>
            {pwStatus && <p role="status" className={`text-xs ${pwStatus.ok ? "text-green-700" : "text-red-600"}`}>{pwStatus.text}</p>}
          </div>
        </form>
      </AccountPanel>
    </>
  );
}

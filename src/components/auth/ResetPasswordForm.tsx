"use client";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { FormField, inputClass } from "@/components/ui/FormField";
import { postJson } from "@/lib/http";
import { AuthCard } from "./AuthCard";

export function ResetPasswordForm({ token }: { token: string }) {
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy) return;
    const f = new FormData(e.currentTarget);
    const password = String(f.get("password"));
    if (password !== f.get("confirm")) return setError("Passwords do not match.");
    setBusy(true); setError("");
    const r = await postJson("/api/auth/reset", { token, password });
    setBusy(false);
    if (!r.ok) return setError(r.data.error ?? "Could not reset the password.");
    setDone(true);
  };

  if (!token) return <AuthCard className="max-w-[448px]"><p className="text-center text-sm text-red-600">This reset link is not valid. <Link href="/forgot-password" className="font-semibold underline">Ask for a new one</Link>.</p></AuthCard>;

  return (
    <AuthCard className="max-w-[448px]">
      {done ? (
        <div role="status" className="space-y-4 text-center">
          <h2 className="text-lg font-bold">Password updated</h2>
          <Link href="/login" className="flex h-11 items-center justify-center rounded-xl bg-brand-dark text-[13px] font-semibold text-white">Sign In</Link>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="space-y-4">
          <FormField label="New Password" htmlFor="np"><input id="np" name="password" type="password" required minLength={8} autoComplete="new-password" placeholder="Min. 8 characters" className={`${inputClass} h-[42px]`} /></FormField>
          <FormField label="Confirm New Password" htmlFor="cp"><input id="cp" name="confirm" type="password" required minLength={8} autoComplete="new-password" placeholder="Re-enter password" className={`${inputClass} h-[42px]`} /></FormField>
          {error && <p role="alert" className="text-xs font-medium text-red-600">{error}</p>}
          <Button type="submit" disabled={busy} className="h-11 w-full rounded-xl text-[13px] disabled:opacity-60">{busy ? "Saving..." : "Set New Password"}</Button>
        </form>
      )}
    </AuthCard>
  );
}

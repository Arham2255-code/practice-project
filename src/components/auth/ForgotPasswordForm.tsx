"use client";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { FormField, inputClass } from "@/components/ui/FormField";
import { postJson } from "@/lib/http";
import { AuthCard } from "./AuthCard";

export function ForgotPasswordForm() {
  const [sentTo, setSentTo] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy) return;
    const email = String(new FormData(e.currentTarget).get("email"));
    setBusy(true); setError("");
    const r = await postJson("/api/auth/forgot", { email });
    setBusy(false);
    if (!r.ok) return setError(r.data.error ?? "Something went wrong. Please try again.");
    setSentTo(email);
  };

  return (
    <AuthCard className="max-w-[448px]">
      {sentTo ? (
        <div role="status" className="space-y-3 text-center">
          <h2 className="text-lg font-bold">Check your email</h2>
          <p className="text-sm text-gray-500">If an account exists for <b className="break-all text-ink">{sentTo}</b>, a password reset link has been sent.</p>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="space-y-4">
          <FormField label="Email Address" htmlFor="reset-email">
            <input id="reset-email" name="email" type="email" required autoComplete="email" placeholder="research@institution.edu" className={`${inputClass} h-[42px]`} />
          </FormField>
          {error && <p role="alert" className="text-xs font-medium text-red-600">{error}</p>}
          <Button type="submit" disabled={busy} className="h-11 w-full rounded-xl text-[13px] disabled:opacity-60">{busy ? "Sending..." : "Send Reset Link"}</Button>
        </form>
      )}
      <p className="mt-5 border-t border-gray-100 pt-5 text-center text-[13px] text-gray-500"><Link href="/login" className="font-semibold text-brand">Back to Sign In</Link></p>
    </AuthCard>
  );
}

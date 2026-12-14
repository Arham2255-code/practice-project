"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { FormField, inputClass } from "@/components/ui/FormField";
import { postJson } from "@/lib/http";
import { AuthCard } from "./AuthCard";
import { SocialButtons } from "./SocialButtons";
import { TrustRow } from "./TrustRow";

export function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy) return;
    const form = new FormData(e.currentTarget);
    setBusy(true); setError("");
    const r = await postJson("/api/auth/login", { email: form.get("email"), password: form.get("password") });
    setBusy(false);
    if (!r.ok) return setError(r.data.error ?? "Could not sign in.");
    router.push("/account");
    router.refresh();
  };

  return (
    <AuthCard className="max-w-[448px]">
      <form onSubmit={onSubmit} className="space-y-4">
        <FormField label="Email Address" htmlFor="email">
          <input id="email" name="email" type="email" required autoComplete="email" placeholder="research@institution.edu" className={`${inputClass} h-[42px]`} />
        </FormField>
        <div>
          <div className="mb-2 flex items-baseline justify-between">
            <label htmlFor="password" className="text-[13px] font-semibold">Password</label>
            <Link href="/forgot-password" className="text-[11px] font-semibold text-brand">Forgot Password?</Link>
          </div>
          <input id="password" name="password" type="password" required autoComplete="current-password" placeholder="Enter your password" className={`${inputClass} h-[42px]`} />
        </div>
        <Button type="submit" disabled={busy} className="h-11 w-full rounded-xl text-[13px] disabled:opacity-60">{busy ? "Signing in..." : "Sign In to Research Portal"}</Button>
        {error && <p role="alert" className="text-center text-xs font-medium text-red-600">{error}</p>}
      </form>

      <div className="my-4 flex items-center gap-3 text-[11px] text-gray-400">
        <span className="h-px flex-1 bg-gray-200" />or continue with<span className="h-px flex-1 bg-gray-200" />
      </div>
      <SocialButtons />

      <div className="mt-5 space-y-4 border-t border-gray-100 pt-5 text-center">
        <p className="text-[13px] text-gray-500">New research institution? <Link href="/register" className="font-semibold text-brand">Register for Access</Link></p>
        <TrustRow />
      </div>
    </AuthCard>
  );
}

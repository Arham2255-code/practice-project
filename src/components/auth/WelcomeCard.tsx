"use client";
import { CircleCheck, Copy, Gift, LogIn } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { AuthCard } from "./AuthCard";

type Props = { name: string; email: string; code: string };

export function WelcomeCard({ name, email, code }: Props) {
  const [copied, setCopied] = useState(false);
  const firstName = name.trim().split(/\s+/)[0] || "there";

  const copy = async () => {
    try { await navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* clipboard blocked */ }
  };

  return (
    <AuthCard className="max-w-[448px] p-8">
      <span className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-ice text-brand"><CircleCheck className="h-7 w-7" /></span>
      <h1 className="text-center text-2xl font-bold">Welcome to AminomaxPro!</h1>
      <p className="mb-6 mt-3 text-center text-[13px] text-gray-500">Registration complete! Your account <b className="break-all text-brand">{email}</b> is ready.</p>

      <div className="overflow-hidden rounded-xl border border-gray-200 text-xs">
        <div className="flex items-center gap-2 bg-navy px-4 py-3 text-[11px] font-semibold text-white"><Gift className="h-3.5 w-3.5 text-sky-400" />Your Welcome Gift</div>
        <div className="space-y-2 p-4 text-gray-500">
          <p className="text-sm text-ink">Hi <b>{firstName}</b>,</p>
          <p className="leading-relaxed">Thank you for registering with AminomaxPro! As a welcome gift, here’s your exclusive <b className="text-ink">10% off</b> coupon for your first order. This code is unique to your account and can only be used once.</p>
          <div className="rounded-xl border border-line bg-gradient-to-b from-ice to-[#c9d6e6] p-3 text-center">
            <p className="mb-2 text-[11px]">Your exclusive welcome code:</p>
            <button type="button" onClick={copy} className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-navy font-mono text-base font-medium tracking-[0.18em] text-[#2f6fba]">
              {code}<Copy className="h-3.5 w-3.5" aria-hidden />
            </button>
            <p className="mt-2 text-[10px] text-gray-400" aria-live="polite">{copied ? "Copied!" : "Click to copy • One-time use • 10% off"}</p>
          </div>
          <p className="text-[10.5px] leading-snug text-gray-400">Apply this code at checkout. Valid on your first order only. For research use only — not for human consumption.</p>
        </div>
      </div>

      <Link href="/account" className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-brand-dark font-display text-[13px] font-semibold text-white"><LogIn className="h-3.5 w-3.5" />Go to My Account</Link>
    </AuthCard>
  );
}

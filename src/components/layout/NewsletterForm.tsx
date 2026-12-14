"use client";
import { useState } from "react";
import { postJson } from "@/lib/http";

/** Footer sign-up. The address is saved in the database (table Subscriber). */
export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true); setError("");
    const r = await postJson("/api/newsletter", { email });
    setBusy(false);
    if (!r.ok) return setError(r.data.error ?? "Could not subscribe. Please try again.");
    setDone(email.trim());
  };

  if (done) return <p role="status" className="mt-[18px] rounded-[9px] bg-[#23405f] px-4 py-3 text-sm text-[#bdc9da]">Thanks! We will send updates to <b className="break-all text-white">{done}</b>.</p>;

  return (
    <form onSubmit={submit}>
      <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} aria-label="Your research email" placeholder="Your research email" className="mt-[18px] h-[42px] w-full rounded-[9px] border border-[#38577d] bg-[#23405f] px-4 text-sm placeholder:text-[#8fa1b8]" />
      <button type="submit" disabled={busy} className="mt-2 h-10 w-full rounded-[9px] bg-brand-dark text-[13px] font-medium text-white disabled:opacity-60">{busy ? "Subscribing..." : "Subscribe"}</button>
      {error && <p role="alert" className="mt-2 text-xs text-red-300">{error}</p>}
    </form>
  );
}

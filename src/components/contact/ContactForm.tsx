"use client";
import { Send } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { FormField, inputClass } from "@/components/ui/FormField";
import { contactSubjects } from "@/data/contact";
import { postJson } from "@/lib/http";

const MAX = 500;

export function ContactForm() {
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy) return;
    const f = new FormData(e.currentTarget);
    setBusy(true); setError("");
    const r = await postJson("/api/contact", { name: f.get("name"), email: f.get("email"), institution: f.get("institution"), subject: f.get("subject"), message: f.get("message") });
    setBusy(false);
    if (!r.ok) return setError(r.data.error ?? "Could not send your message. Please try again.");
    setSent(true);
  };

  if (sent) {
    return (
      <div role="status" className="rounded-2xl border border-line bg-ice p-8 text-center">
        <h3 className="text-lg font-bold">Message sent</h3>
        <p className="mt-2 text-sm text-[#586578]">Thank you. Our team will get back to you soon.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-[18px]">
      <div className="grid gap-[18px] sm:grid-cols-2">
        <FormField label="Full Name" htmlFor="name" required>
          <input id="name" name="name" required placeholder="Dr. Jane Smith" className={`${inputClass} h-[42px]`} />
        </FormField>
        <FormField label="Email Address" htmlFor="email" required>
          <input id="email" name="email" type="email" required placeholder="researcher@lab.edu" className={`${inputClass} h-[42px]`} />
        </FormField>
      </div>
      <FormField label="Institution / Company" htmlFor="institution">
        <input id="institution" name="institution" placeholder="Your research institution" className={`${inputClass} h-[42px]`} />
      </FormField>
      <FormField label="Subject" htmlFor="subject" required>
        <select id="subject" name="subject" required defaultValue="" className={`${inputClass} h-[42px]`}>
          <option value="" disabled>Select a subject...</option>
          {contactSubjects.map((s) => <option key={s}>{s}</option>)}
        </select>
      </FormField>
      <FormField label="Message" htmlFor="message" required>
        <textarea
          id="message" name="message" required rows={5} maxLength={MAX}
          value={message} onChange={(e) => setMessage(e.target.value)}
          placeholder="Describe your inquiry in detail..."
          className={`${inputClass} resize-none py-3`}
        />
        <p className="mt-1 text-right text-xs text-gray-400">{message.length}/{MAX}</p>
      </FormField>
      {error && <p role="alert" className="text-xs font-medium text-red-600">{error}</p>}
      <Button type="submit" size="lg" disabled={busy} className="h-[46px] w-full rounded-xl disabled:opacity-60" icon={<Send className="h-3.5 w-3.5" />}>{busy ? "Sending..." : "Send Message"}</Button>
    </form>
  );
}

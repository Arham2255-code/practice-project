"use client";
import Image from "next/image";
import { Check, CircleX } from "lucide-react";
import { useEffect, useState } from "react";
import { Modal } from "@/components/ui/Modal";

const KEY = "age21";

export function AgeGate() {
  const [open, setOpen] = useState(false);
  useEffect(() => { try { setOpen(sessionStorage.getItem(KEY) !== "1"); } catch { setOpen(true); } }, []);
  const accept = () => { try { sessionStorage.setItem(KEY, "1"); } catch {} setOpen(false); };

  return (
    <Modal open={open} labelledBy="age-title" className="max-w-[440px] border-t-[5px] border-brand px-[26px] pb-7 pt-11 text-center">
      <Image src="/images/logo.png" alt="AminomaxPro" width={120} height={40} className="mx-auto h-[26px] w-auto" />
      <div className="mx-auto mb-4 mt-[38px] grid h-14 w-14 place-items-center rounded-full bg-brand font-display text-[19px] font-bold text-white">21+</div>
      <h2 id="age-title" className="text-[22px] font-bold">Age Verification Required</h2>
      <p className="mb-6 mt-2.5 font-display text-[13px] font-semibold text-brand">You must be 21 or older to enter</p>
      <div className="rounded-xl border border-line bg-ice p-4 text-left text-xs leading-relaxed text-[#586578]">
        <b className="mb-1.5 block font-display text-xs font-bold text-ink">Research Use Only — Disclaimer</b>
        All products sold on AminomaxPro are strictly for <strong className="text-ink">laboratory and research purposes only</strong>. They are <strong className="text-ink">not intended for human consumption</strong>, medical use, or veterinary use. By entering this site, you confirm that you are a qualified researcher or professional and agree to our <a className="text-brand underline" href="/terms">Terms of Use</a> and <a className="text-brand underline" href="/research-use">Research Use Policy</a>.
      </div>
      <p className="mb-3.5 mt-[22px] font-display text-[13px] font-semibold">Do you confirm that you are <span className="text-brand">21 years of age or older?</span></p>
      <button onClick={accept} className="flex h-12 w-full items-center justify-center gap-2 rounded-[10px] bg-brand font-display text-sm font-semibold text-white"><Check className="h-4 w-4" />Yes, I am 21 or older — Enter Site</button>
      <a href="https://www.google.com" className="mt-2.5 flex h-[42px] w-full items-center justify-center gap-2 rounded-[10px] bg-gray-100 font-display text-[13px] font-medium text-mute"><CircleX className="h-4 w-4" />No, I am under 21 — Leave</a>
      <small className="mt-5 block text-[10.5px] leading-normal text-gray-400">By clicking “Enter Site” you agree to our Terms of Use, Privacy Policy, and Research Use Policy. You confirm you meet the minimum age requirement of 21+.</small>
    </Modal>
  );
}
import { Lock, LogIn, UserPlus } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { accessBenefits } from "@/data/auth";

/** Shown when a visitor who is not signed in tries to open the catalog. */
export function AccessRequiredCard() {
  return (
    <div className="w-full max-w-[448px] overflow-hidden rounded-3xl bg-white text-ink shadow-2xl">
      <div className="h-2.5 bg-gradient-to-r from-navy to-brand" />
      <div className="p-8 text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-ice text-brand"><Lock className="h-7 w-7" /></span>
        <h1 className="mt-6 text-[28px] font-extrabold leading-tight tracking-tight">Research Portal Access Required</h1>
        <p className="mt-3 text-[15px] leading-relaxed text-mute">Our peptide catalog is restricted to verified research institutions. Create a free account or sign in to browse and purchase products.</p>

        <ul className="my-6 space-y-3 text-left">
          {accessBenefits.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-3.5 text-[15px] text-gray-600">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-ice text-brand"><Icon className="h-4 w-4" /></span>{text}
            </li>
          ))}
        </ul>

        <Button href="/register" size="lg" className="h-12 w-full rounded-xl" icon={<UserPlus className="h-4 w-4" />}>Create Research Account</Button>
        <Button href="/login" variant="outlineBrand" size="lg" className="mt-3 h-12 w-full rounded-xl" icon={<LogIn className="h-4 w-4" />}>Sign In to Existing Account</Button>
        <Link href="/" className="mt-4 inline-block text-sm text-gray-400">Continue browsing without access</Link>
      </div>
    </div>
  );
}

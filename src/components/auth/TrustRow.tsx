import { BadgeCheck, Lock, ShieldCheck } from "lucide-react";

const items = [
  { icon: ShieldCheck, text: "Secure Login" },
  { icon: Lock, text: "Encrypted" },
  { icon: BadgeCheck, text: "Verified Only" },
];

export function TrustRow() {
  return (
    <ul className="flex justify-center gap-5 text-[11px] text-gray-400">
      {items.map(({ icon: Icon, text }) => <li key={text} className="flex items-center gap-1.5"><Icon className="h-3 w-3 text-brand" />{text}</li>)}
    </ul>
  );
}

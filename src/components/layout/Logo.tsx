import Image from "next/image";
import Link from "next/link";

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={className}>
      <Image src="/images/logo.png" alt="AminomaxPro" width={140} height={47} priority className="h-[34px] w-auto" />
    </Link>
  );
}
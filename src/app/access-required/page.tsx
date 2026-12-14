import { AccessRequiredCard } from "@/components/auth/AccessRequiredCard";
import { AuthShell } from "@/components/auth/AuthShell";

export const metadata = { title: "Access Required – AminomaxPro" };

export default function AccessRequiredPage() {
  return (
    <AuthShell hideLogo>
      <AccessRequiredCard />
    </AuthShell>
  );
}

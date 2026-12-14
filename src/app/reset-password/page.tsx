import { AuthShell } from "@/components/auth/AuthShell";
import { ResetPasswordForm } from "@/components/auth/ResetPasswordForm";

export const metadata = { title: "Choose a New Password – AminomaxPro" };

export default function ResetPasswordPage({ searchParams }: { searchParams: { token?: string } }) {
  return (
    <AuthShell title="Choose a New Password" subtitle="Enter a new password for your account" footer="For research use only. Not for human consumption.">
      <ResetPasswordForm token={searchParams.token ?? ""} />
    </AuthShell>
  );
}

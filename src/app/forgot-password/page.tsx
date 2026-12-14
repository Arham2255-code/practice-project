import { AuthShell } from "@/components/auth/AuthShell";
import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm";

export const metadata = { title: "Reset Password – AminomaxPro" };

export default function ForgotPasswordPage() {
  return (
    <AuthShell title="Reset Your Password" subtitle="Enter your email and we will send you a reset link" footer="For research use only. Not for human consumption.">
      <ForgotPasswordForm />
    </AuthShell>
  );
}

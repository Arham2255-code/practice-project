import { AuthShell } from "@/components/auth/AuthShell";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata = { title: "Research Portal Login – AminomaxPro" };

export default function LoginPage() {
  return (
    <AuthShell title="Research Portal Login" subtitle="Access restricted to verified research institutions" footer="For research use only. Not for human consumption.">
      <LoginForm />
    </AuthShell>
  );
}

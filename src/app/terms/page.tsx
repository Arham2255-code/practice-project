import { PolicyPage } from "@/components/policy/PolicyPage";
import { terms } from "@/data/policies/terms";

export const metadata = { title: "Terms & Conditions – AminomaxPro" };

export default function TermsPage() {
  return <PolicyPage content={terms} />;
}

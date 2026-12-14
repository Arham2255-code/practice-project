import { PolicyPage } from "@/components/policy/PolicyPage";
import { privacy } from "@/data/policies/privacy";

export const metadata = { title: "Privacy Policy – AminomaxPro" };

export default function PrivacyPage() {
  return <PolicyPage content={privacy} />;
}

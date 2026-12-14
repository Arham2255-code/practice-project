import { PolicyPage } from "@/components/policy/PolicyPage";
import { compliance } from "@/data/policies/compliance";

export const metadata = { title: "Research Use Only – AminomaxPro" };

export default function ResearchUsePage() {
  return <PolicyPage content={compliance} />;
}

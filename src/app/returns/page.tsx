import { PolicyPage } from "@/components/policy/PolicyPage";
import { returns } from "@/data/policies/returns";

export const metadata = { title: "Return Policy – AminomaxPro" };

export default function ReturnsPage() {
  return <PolicyPage content={returns} />;
}

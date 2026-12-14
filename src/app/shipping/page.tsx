import { PolicyPage } from "@/components/policy/PolicyPage";
import { ShippingOptions } from "@/components/policy/ShippingOptions";
import { shipping } from "@/data/policies/shipping";

export const metadata = { title: "Shipping Policy – AminomaxPro" };

export default function ShippingPage() {
  return <PolicyPage content={shipping} top={<ShippingOptions />} />;
}

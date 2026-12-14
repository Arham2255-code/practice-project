import { redirect } from "next/navigation";
import { AddressForm } from "@/components/account/AddressForm";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";

export const metadata = { title: "Addresses – AminomaxPro" };
export const dynamic = "force-dynamic";

export default async function AddressesPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  const a = await db.address.findUnique({ where: { userId: user.id } });
  return <AddressForm initial={a ? { street: a.street, city: a.city, state: a.state, zip: a.zip, country: a.country } : undefined} />;
}

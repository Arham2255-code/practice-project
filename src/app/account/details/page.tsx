import { redirect } from "next/navigation";
import { AccountDetailsForms } from "@/components/account/AccountDetailsForms";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";

export const metadata = { title: "Account Details – AminomaxPro" };
export const dynamic = "force-dynamic";

export default async function DetailsPage() {
  const current = await getCurrentUser();
  if (!current) redirect("/login");
  const u = await db.user.findUnique({ where: { id: current.id } });
  if (!u) redirect("/login");
  const [firstName, ...rest] = u.name.split(" ");
  return <AccountDetailsForms initial={{ firstName, lastName: rest.join(" "), email: u.email, phone: u.phone, company: u.company, license: u.license }} />;
}

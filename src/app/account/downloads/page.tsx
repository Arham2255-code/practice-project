import { redirect } from "next/navigation";
import { DownloadsList } from "@/components/account/DownloadsList";
import { getCurrentUser } from "@/lib/auth";
import { getOrders } from "@/lib/account-data";

export const metadata = { title: "Downloads – AminomaxPro" };
export const dynamic = "force-dynamic";

export default async function DownloadsPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return <DownloadsList orders={await getOrders(user.id)} />;
}

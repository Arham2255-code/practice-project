import { redirect } from "next/navigation";
import { AccountBreadcrumbs } from "@/components/account/AccountBreadcrumbs";
import { AccountSidebar } from "@/components/account/AccountSidebar";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { TopBar } from "@/components/layout/TopBar";
import { getCurrentUser } from "@/lib/auth";

/** Wraps every /account/... page. Visitors who are not signed in are sent to the login page. */
export default async function AccountLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  return (
    <>
      <TopBar />
      <Header />
      <div className="bg-[#f7fbff] px-6 py-8">
        <div className="mx-auto max-w-[1060px]">
          <AccountBreadcrumbs />
          <div className="grid items-start gap-6 lg:grid-cols-[246px_1fr]">
            <AccountSidebar user={{ name: user.name, email: user.email }} />
            <main className="min-w-0 space-y-6">{children}</main>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

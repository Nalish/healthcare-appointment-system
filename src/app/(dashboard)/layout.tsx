import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import { getDemoUser } from "@/lib/demo-user";
import { redirect } from "next/navigation";

export default async function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const demoUser = await getDemoUser();

  // Ensure the demo account exists and is active.
  if (!demoUser || !demoUser.isActive) {
    redirect("/");
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar role={demoUser.role} />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          name={demoUser.fullName}
          role={demoUser.role}
        />

        <main className="flex-1 p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
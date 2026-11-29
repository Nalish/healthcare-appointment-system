
import { Suspense } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";

export const instant = false;

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const demoUser = {
    name: "Demo Patient",
    role: "PATIENT" as const,
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Suspense fallback={<aside className="w-64 bg-primary-dark" />}>
        <Sidebar role={demoUser.role} />
      </Suspense>

      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          name={demoUser.name}
          role={demoUser.role}
        />

        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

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
    <div className="min-h-screen bg-gray-50">
      <Sidebar role={demoUser.role} />

      <div className="md:ml-64">
     <Header
  name={demoUser.name}
  role={demoUser.role}
/>

        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
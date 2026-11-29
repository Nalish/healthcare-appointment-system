import { Suspense } from "react";
import PatientDashboard from "@/components/dashboard/PatientDashboard";

export default function DashboardPage() {
  return (
    <Suspense fallback={<p className="p-6">Loading dashboard...</p>}>
      <PatientDashboard />
    </Suspense>
  );
}

import { Suspense } from "react";
import { getDemoUser } from "@/lib/demo-user";
import Notifications from "@/components/notifications/Notifications";

export default function NotificationsPage() {
  return (
    <Suspense fallback={<p>Loading notifications...</p>}>
      <NotificationsContent />
    </Suspense>
  );
}

async function NotificationsContent() {
  const demoUser = await getDemoUser();

  if (!demoUser || !demoUser.isActive) {
    return <p>Demo user not found or inactive.</p>;
  }

  return <Notifications userId={demoUser.id} />;
}

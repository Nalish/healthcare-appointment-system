
import { Suspense } from "react";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Notifications from "@/components/notifications/Notifications";

export default function NotificationsPage() {
  return (
    <Suspense fallback={<p>Loading notifications...</p>}>
      <NotificationsContent />
    </Suspense>
  );
}

async function NotificationsContent() {
  const session = await auth();

  const userId = session?.user?.id;

  if (!userId) {
    redirect("/signin");
  }

  return <Notifications userId={userId} />;
}

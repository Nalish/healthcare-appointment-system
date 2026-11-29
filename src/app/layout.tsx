
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./global.css";

export const metadata: Metadata = {
  title: {
    default: "Healthcare Appointment System",
    template: "%s | Healthcare Appointment System",
  },
  description:
    "A healthcare appointment management system that makes booking and managing appointments easier.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

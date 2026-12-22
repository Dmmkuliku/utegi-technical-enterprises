import type { Metadata } from "next";
import { AdminPortal } from "@/components/AdminPortal";

export const metadata: Metadata = {
  title: "Website Administration",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminPortal />;
}

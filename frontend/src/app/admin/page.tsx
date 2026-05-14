import type { Metadata } from "next";
import { AdminPanel } from "@/components/AdminPanel";

export const metadata: Metadata = {
  title: "Admin",
  description: "Admin panel for managing the portfolio content."
};

export default function AdminPage() {
  return <AdminPanel />;
}

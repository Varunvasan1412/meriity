import type { Metadata } from "next";
import AdminApp from "@/components/admin/AdminApp";

// Admin panel (30 Nov): enquiries, applications, subscribers and guide downloads, from the PHP API at /api.
// Kept out of search engines; there is no link to it from the site.
export const metadata: Metadata = {
  title: "Admin | Meriity",
  robots: { index: false, follow: false, nocache: true },
};

export default function AdminPage() {
  return <AdminApp />;
}

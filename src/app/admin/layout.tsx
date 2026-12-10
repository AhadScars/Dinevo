import { ConsoleShell } from "@/components/shell";
import { requireAdminPage } from "@/lib/guards";

export const metadata = { title: "Admin", robots: { index: false, follow: false } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdminPage();
  return (
    <ConsoleShell
      area="Super admin"
      links={[
        { href: "/admin", label: "Dashboard" },
        { href: "/admin/restaurants", label: "Restaurants" },
        { href: "/admin/plans", label: "Plans" },
        { href: "/admin/messages", label: "Messages" },
      ]}
    >
      {children}
    </ConsoleShell>
  );
}

import { ConsoleShell } from "@/components/shell";
import { requireOwnerPage } from "@/lib/guards";

export const metadata = { title: "Restaurant", robots: { index: false, follow: false } };

export default async function OwnerLayout({ children }: { children: React.ReactNode }) {
  const restaurant = await requireOwnerPage();
  return (
    <ConsoleShell
      wide
      area="Restaurant"
      account={{
        name: restaurant.name,
        owner: restaurant.ownerName,
        username: restaurant.username,
        phone: restaurant.phone,
        city: restaurant.city,
      }}
      links={[
        { href: "/owner", label: "Overview" },
        { href: "/owner/categories", label: "Categories" },
        { href: "/owner/menu", label: "Menu" },
        { href: "/owner/qr", label: "QR" },
        { href: "/owner/settings", label: "Settings" },
      ]}
    >
      {children}
    </ConsoleShell>
  );
}

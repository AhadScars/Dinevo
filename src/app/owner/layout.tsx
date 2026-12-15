import { ConsoleShell } from "@/components/shell";
import { getMenuQr, listCategories, listItems } from "@/lib/db/repo";
import { requireOwnerPage } from "@/lib/guards";

export const metadata = { title: "Restaurant", robots: { index: false, follow: false } };

export default async function OwnerLayout({ children }: { children: React.ReactNode }) {
  const restaurant = await requireOwnerPage();
  const categories = await listCategories(restaurant.id);
  const dishes = await listItems(restaurant.id);
  const menuQr = await getMenuQr(restaurant.id);
  const shown = dishes.filter((dish) => dish.available).length;

  return (
    <ConsoleShell
      wide
      area="Restaurant"
      kicker="Restaurant management"
      account={{
        name: restaurant.name,
        owner: restaurant.ownerName,
        username: restaurant.username,
        phone: restaurant.phone,
        city: restaurant.city,
        status: restaurant.status,
      }}
      links={[
        { href: "/owner", label: "Overview" },
        { href: "/owner/categories", label: "Categories", badge: String(categories.length) },
        { href: "/owner/menu", label: "Menu", badge: String(shown) },
        { href: "/owner/qr", label: "QR code", badge: menuQr ? "Ready" : "None" },
        { href: "/owner/settings", label: "Settings" },
      ]}
    >
      {children}
    </ConsoleShell>
  );
}

import { OwnerSettings } from "@/components/owner-settings";
import { getMenuQr, getPlan, listCategories } from "@/lib/db/repo";
import { daysUntil, formatDay, todayIST } from "@/lib/dates";
import { requireOwnerPage } from "@/lib/guards";

export const metadata = { title: "Settings" };

export default async function SettingsPage() {
  const restaurant = await requireOwnerPage();
  const today = todayIST();
  const plan = restaurant.planId ? await getPlan(restaurant.planId) : null;
  const menuQr = await getMenuQr(restaurant.id);
  const categories = await listCategories(restaurant.id);
  const days = restaurant.planEndsAt ? daysUntil(today, restaurant.planEndsAt) : null;
  const daysLabel = days === null ? null : days < 0 ? "Plan ended" : days === 0 ? "Ends today" : `${days} days left`;

  return (
    <OwnerSettings
      username={restaurant.username}
      status={restaurant.status}
      planName={plan?.name ?? null}
      validLabel={restaurant.planEndsAt ? formatDay(restaurant.planEndsAt) : null}
      daysLabel={daysLabel}
      qrId={menuQr?.id ?? null}
      categories={categories.map((category) => category.name)}
      initial={{
        name: restaurant.name,
        address: restaurant.address,
        city: restaurant.city,
        phone: restaurant.phone,
        gst: restaurant.gstNumber ?? "",
        welcome: restaurant.welcome ?? "",
      }}
    />
  );
}

import Link from "next/link";
import { Card, ConsoleHeader, Notice, StatTile, StatusPill, panelTitle, quietButton } from "@/components/ui";
import { getMenuQr, getPlan, listCategories, listItems } from "@/lib/db/repo";
import { daysUntil, formatDay, todayIST } from "@/lib/dates";
import { requireOwnerPage } from "@/lib/guards";
import { ownerBlockMessage } from "@/lib/status";

export const metadata = { title: "Overview" };

export default async function OwnerHomePage() {
  const restaurant = await requireOwnerPage();
  const today = todayIST();
  const plan = restaurant.planId ? await getPlan(restaurant.planId) : null;
  const message = ownerBlockMessage(
    restaurant.status,
    restaurant.planStartsAt,
    restaurant.planEndsAt,
    today,
    formatDay,
  );
  const categories = await listCategories(restaurant.id);
  const dishes = await listItems(restaurant.id);
  const menuQr = await getMenuQr(restaurant.id);
  const shown = dishes.filter((dish) => dish.available).length;
  const hidden = dishes.length - shown;
  const days =
    restaurant.planEndsAt && restaurant.status === "active" ? daysUntil(today, restaurant.planEndsAt) : null;

  const planHint = restaurant.planStartsAt && restaurant.planEndsAt
    ? `${formatDay(restaurant.planStartsAt)} – ${formatDay(restaurant.planEndsAt)}`
    : "Validity is not set";
  const daysHint = days === null ? "The menu follows the plan dates" : days < 0 ? "Plan ended" : days === 0 ? "Ends today" : `${days} days left`;

  return (
    <div className="grid w-full gap-6">
      <ConsoleHeader
        kicker="Restaurant"
        title={restaurant.name}
        text={`${restaurant.city} · ${restaurant.phone} · @${restaurant.username}`}
        extra={<StatusPill status={restaurant.status} />}
      />

      {message ? <Notice tone={restaurant.status === "active" ? "warn" : "bad"}>{message}</Notice> : null}

      <div className="grid w-full gap-3 sm:grid-cols-3">
        <StatTile label="Plan" value={plan ? plan.name : "Not assigned"} hint={`${planHint} · ${daysHint}`} />
        <StatTile
          label="Menu"
          value={shown}
          hint={`${categories.length} categories · ${hidden === 0 ? "nothing hidden" : `${hidden} hidden`}`}
        />
        <StatTile
          label="Menu QR"
          value={menuQr ? "Ready" : "Not created"}
          hint={menuQr ? "One code for every table" : "Created when the restaurant is approved"}
        />
      </div>

      <div className="grid w-full gap-4 xl:grid-cols-2">
        <Card>
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className={panelTitle}>Menu</h2>
            <div className="flex gap-4 text-sm">
              <Link href="/owner/categories" className="text-[#0b1f44] hover:underline">
                Categories
              </Link>
              <Link href="/owner/menu" className="text-[#0b1f44] hover:underline">
                Edit menu
              </Link>
            </div>
          </div>
          {categories.length === 0 ? (
            <p className="mt-4 text-sm leading-6 text-muted">No categories yet. Add one, then add dishes under it.</p>
          ) : (
            <ul className="mt-4 divide-y divide-[#e6ebf4]">
              {categories.map((category) => {
                const count = dishes.filter((dish) => dish.categoryId === category.id && dish.available).length;
                return (
                  <li key={category.id} className="flex items-center justify-between gap-3 py-3 text-sm">
                    <span className="font-medium text-[#0b1f44]">{category.name}</span>
                    <span className="text-[#5b6b80]">{count} on the menu</span>
                  </li>
                );
              })}
            </ul>
          )}
        </Card>

        <Card>
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className={panelTitle}>Menu QR</h2>
            <Link href="/owner/qr" className="text-sm text-[#0b1f44] hover:underline">
              Open QR
            </Link>
          </div>
          <p className="mt-4 max-w-xl text-sm leading-6 text-muted">
            {menuQr
              ? "Print this code and put it on every table. The menu is the same everywhere."
              : "The QR is created when Scanora approves the restaurant."}
          </p>
          {menuQr ? (
            <Link href="/owner/qr/print" className={`${quietButton} mt-4`}>
              Print
            </Link>
          ) : null}
        </Card>
      </div>

      <div className="grid w-full gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Link href="/owner/categories" className="rounded-xl border border-[#e6ebf4] bg-white px-4 py-4 shadow-[0_1px_2px_rgba(11,31,68,0.04)] hover:border-[#c5d2ea]">
          <p className="text-sm font-semibold text-[#0b1f44]">Categories</p>
          <p className="mt-1 text-sm leading-6 text-[#5b6b80]">Choose a photo and save a category.</p>
        </Link>
        <Link href="/owner/menu" className="rounded-xl border border-[#e6ebf4] bg-white px-4 py-4 shadow-[0_1px_2px_rgba(11,31,68,0.04)] hover:border-[#c5d2ea]">
          <p className="text-sm font-semibold text-[#0b1f44]">Update the menu</p>
          <p className="mt-1 text-sm leading-6 text-[#5b6b80]">Change a price or hide a dish.</p>
        </Link>
        <Link href="/owner/qr" className="rounded-xl border border-[#e6ebf4] bg-white px-4 py-4 shadow-[0_1px_2px_rgba(11,31,68,0.04)] hover:border-[#c5d2ea]">
          <p className="text-sm font-semibold text-[#0b1f44]">Print the QR</p>
          <p className="mt-1 text-sm leading-6 text-[#5b6b80]">One code for the restaurant. Print it as many times as you need.</p>
        </Link>
        <Link href="/owner/settings" className="rounded-xl border border-[#e6ebf4] bg-white px-4 py-4 shadow-[0_1px_2px_rgba(11,31,68,0.04)] hover:border-[#c5d2ea]">
          <p className="text-sm font-semibold text-[#0b1f44]">Restaurant profile</p>
          <p className="mt-1 text-sm leading-6 text-[#5b6b80]">Name, address, GSTIN, phone, and password.</p>
        </Link>
      </div>
    </div>
  );
}

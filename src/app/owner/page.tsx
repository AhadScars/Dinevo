import Link from "next/link";
import { Card, Notice, PosterBanner, PosterCardHead, StatusPill, quietButton } from "@/components/ui";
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

  return (
    <div className="grid w-full gap-4">
      <PosterBanner
        center
        kicker="Restaurant"
        title={restaurant.name}
        //text={`${restaurant.address || restaurant.city} · ${restaurant.phone} · @${restaurant.username}${restaurant.welcome ? ` · ${restaurant.welcome}` : ""}`}
        extra={<StatusPill status={restaurant.status} />}
      />

      {message ? <Notice tone={restaurant.status === "active" ? "warn" : "bad"}>{message}</Notice> : null}

      <div className="grid w-full gap-4 sm:grid-cols-3">
        <Card tone="menu" className="flex h-full flex-col text-center">
          <PosterCardHead title="Plan" />
          <div className="flex flex-1 flex-col justify-center">
            <p className="text-2xl font-semibold text-[#0b1f44]">{plan ? plan.name : "Not assigned"}</p>
            <p className="mt-2 text-sm text-muted">
              {restaurant.planStartsAt && restaurant.planEndsAt
                ? `${formatDay(restaurant.planStartsAt)} – ${formatDay(restaurant.planEndsAt)}`
                : "Validity is not set"}
            </p>
            <p className="mt-1 text-sm text-muted">
              {days === null ? "The menu follows the plan dates" : days < 0 ? "Plan ended" : days === 0 ? "Ends today" : `${days} days left`}
            </p>
          </div>
        </Card>
        <Card tone="menu" className="flex h-full flex-col text-center">
          <PosterCardHead title="Menu" />
          <div className="flex flex-1 flex-col justify-center">
            <p className="text-2xl font-semibold text-[#0b1f44] tabular-nums">{shown}</p>
            <p className="mt-2 text-sm text-muted">
              {categories.length} categories · {hidden === 0 ? "nothing hidden" : `${hidden} hidden`}
            </p>
          </div>
        </Card>
        <Card tone="menu" className="flex h-full flex-col text-center">
          <PosterCardHead title="Menu QR" />
          <div className="flex flex-1 flex-col justify-center">
            <p className="text-2xl font-semibold text-[#0b1f44]">{menuQr ? "Ready" : "Not created"}</p>
            <p className="mt-2 text-sm text-muted">{menuQr ? "One code for every table" : "Created when the restaurant is approved"}</p>
          </div>
        </Card>
      </div>

      <Card tone="menu" className="w-full text-center">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <h2 className="text-lg font-semibold text-[#0b1f44]">Menu</h2>
          <Link href="/owner/categories" className="text-sm text-olive">
            Categories
          </Link>
          <Link href="/owner/menu" className="text-sm text-olive">
            Edit menu
          </Link>
        </div>
        {categories.length === 0 ? (
          <p className="mt-4 text-sm leading-6 text-muted">No categories yet. Add one, then add dishes under it.</p>
        ) : (
          <ul className="mt-4 w-full divide-y divide-line text-left">
            {categories.map((category) => {
              const count = dishes.filter((dish) => dish.categoryId === category.id && dish.available).length;
              return (
                <li key={category.id} className="flex items-center justify-between gap-3 py-3">
                  <span>{category.name}</span>
                  <span className="text-sm text-muted">{count} on the menu</span>
                </li>
              );
            })}
          </ul>
        )}
      </Card>

      <Card tone="menu" className="w-full text-center">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <h2 className="text-lg font-semibold text-[#0b1f44]">Menu QR</h2>
          <Link href="/owner/qr" className="text-sm text-olive">
            Open QR
          </Link>
        </div>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-muted">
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

      <div className="grid w-full gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Link href="/owner/categories" className="card-lift flex h-full flex-col items-center justify-center rounded-2xl border border-[#e5e7eb] bg-[#f4f7ff] p-5 text-center shadow-[0_8px_18px_rgba(11,31,68,0.06)]">
          <p className="text-lg font-semibold text-[#0b1f44]">Categories</p>
          <p className="mt-2 text-sm leading-6 text-muted">Choose a photo and save a category.</p>
        </Link>
        <Link href="/owner/menu" className="card-lift flex h-full flex-col items-center justify-center rounded-2xl border border-[#e5e7eb] bg-[#f4f7ff] p-5 text-center shadow-[0_8px_18px_rgba(11,31,68,0.06)]">
          <p className="text-lg font-semibold text-[#0b1f44]">Update the menu</p>
          <p className="mt-2 text-sm leading-6 text-muted">Change a price or hide a dish.</p>
        </Link>
        <Link href="/owner/qr" className="card-lift flex h-full flex-col items-center justify-center rounded-2xl border border-[#e5e7eb] bg-[#f4f7ff] p-5 text-center shadow-[0_8px_18px_rgba(11,31,68,0.06)]">
          <p className="text-lg font-semibold text-[#0b1f44]">Print the QR</p>
          <p className="mt-2 text-sm leading-6 text-muted">One code for the restaurant. Print it as many times as you need.</p>
        </Link>
        <Link href="/owner/settings" className="card-lift flex h-full flex-col items-center justify-center rounded-2xl border border-[#e5e7eb] bg-[#f4f7ff] p-5 text-center shadow-[0_8px_18px_rgba(11,31,68,0.06)]">
          <p className="text-lg font-semibold text-[#0b1f44]">Restaurant profile</p>
          <p className="mt-2 text-sm leading-6 text-muted">Name, address, GSTIN, phone, and password.</p>
        </Link>
      </div>
    </div>
  );
}

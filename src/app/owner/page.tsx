import Link from "next/link";
import { OwnerCategoryTable } from "@/components/owner-category-table";
import { Notice, StatusPill } from "@/components/ui";
import { getMenuQr, getPlan, listCategories, listItems } from "@/lib/db/repo";
import { daysUntil, formatDay, todayIST } from "@/lib/dates";
import { requireOwnerPage } from "@/lib/guards";
import { ownerBlockMessage } from "@/lib/status";

export const metadata = { title: "Overview" };

const lineButton =
  "inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#e6ebf4] bg-white px-3 text-sm font-medium text-[#0b1f44] hover:border-[#c5d2ea]";
const solidButton =
  "inline-flex h-9 items-center rounded-lg bg-[#2f6bff] px-3 text-sm font-semibold text-white hover:bg-[#1f5bef]";

function Meter({ percent }: { percent: number }) {
  const width = Math.max(0, Math.min(100, percent));
  return (
    <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[#e6ebf4]">
      <div className="h-full rounded-full bg-[#2f6bff]" style={{ width: `${width}%` }} />
    </div>
  );
}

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
  const days = restaurant.planEndsAt ? daysUntil(today, restaurant.planEndsAt) : null;
  const span =
    restaurant.planStartsAt && restaurant.planEndsAt ? daysUntil(restaurant.planStartsAt, restaurant.planEndsAt) : 0;
  const planPercent = span > 0 && days !== null ? (Math.max(0, days) / span) * 100 : 0;
  const menuPercent = dishes.length === 0 ? 0 : (shown / dishes.length) * 100;
  const menuUrl = menuQr ? `/m/${menuQr.token}` : "";
  const daysLabel = days === null ? "Dates are not set" : days < 0 ? "Plan ended" : days === 0 ? "Ends today" : `${days} days left`;

  return (
    <div className="grid gap-4">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="font-sans text-2xl font-semibold tracking-tight text-[#0b1f44]">{restaurant.name}</h1>
            <span className="rounded-full border border-[#d9e3f5] bg-[#f4f7ff] px-2 py-0.5 text-[11px] font-medium text-[#3d4d66]">
              Restaurant
            </span>
          </div>
          <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-[#5b6b80]">
            <span>
              {restaurant.city} · {restaurant.phone} · @{restaurant.username}
            </span>
            {restaurant.status === "active" ? (
              <span className="rounded-full bg-[#e7f6ec] px-2 py-0.5 text-xs font-medium text-[#157a3a]">Active</span>
            ) : (
              <StatusPill status={restaurant.status} />
            )}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {menuUrl ? (
            <a href={menuUrl} target="_blank" rel="noreferrer" className={lineButton}>
              View live menu
            </a>
          ) : null}
          <Link href="/owner/settings" className={lineButton}>
            Edit profile
          </Link>
          <Link href="/owner/menu" className={solidButton}>
            Add dish
          </Link>
        </div>
      </header>

      {message ? <Notice tone={restaurant.status === "active" ? "warn" : "bad"}>{message}</Notice> : null}

      <div className="grid gap-3 lg:grid-cols-3">
        <section className="rounded-xl border border-[#e6ebf4] bg-white p-4 shadow-[0_1px_2px_rgba(11,31,68,0.04)]">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm text-[#5b6b80]">Plan{plan ? `: ${plan.name}` : ""}</p>
            {restaurant.status === "active" ? (
              <span className="rounded-full bg-[#e7f6ec] px-2 py-0.5 text-xs font-medium text-[#157a3a]">Active</span>
            ) : (
              <StatusPill status={restaurant.status} />
            )}
          </div>
          <p className="mt-3 font-sans text-2xl font-semibold tracking-tight text-[#0b1f44]">{daysLabel}</p>
          <p className="mt-1 text-xs text-[#5b6b80]">
            {restaurant.planStartsAt && restaurant.planEndsAt
              ? `Valid: ${formatDay(restaurant.planStartsAt)} – ${formatDay(restaurant.planEndsAt)}`
              : "Validity is not set"}
          </p>
          <Meter percent={planPercent} />
        </section>

        <section className="rounded-xl border border-[#e6ebf4] bg-white p-4 shadow-[0_1px_2px_rgba(11,31,68,0.04)]">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm text-[#5b6b80]">Menu items</p>
            <Link href="/owner/menu" className="text-sm font-medium text-[#2f6bff] hover:underline">
              Add dish
            </Link>
          </div>
          <p className="mt-3 font-sans text-2xl font-semibold tracking-tight text-[#0b1f44]">{shown} dishes on the menu</p>
          <p className="mt-1 text-xs text-[#5b6b80]">
            {categories.length} categories · {hidden === 0 ? "nothing hidden" : `${hidden} hidden`}
          </p>
          <Meter percent={menuPercent} />
        </section>

        <section className="rounded-xl border border-[#e6ebf4] bg-white p-4 shadow-[0_1px_2px_rgba(11,31,68,0.04)]">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm text-[#5b6b80]">Table menu QR</p>
              <p className="mt-3 font-sans text-2xl font-semibold tracking-tight text-[#0b1f44]">
                {menuQr ? "QR code ready" : "Not created"}
              </p>
              <p className="mt-1 text-xs text-[#5b6b80]">{menuQr ? "One code for every table" : "Created when the restaurant is approved"}</p>
              {menuQr ? (
                <div className="mt-3 flex gap-3 text-sm">
                  <Link href="/owner/qr" className="font-medium text-[#2f6bff] hover:underline">
                    Open QR
                  </Link>
                  <Link href="/owner/qr/print" className="font-medium text-[#2f6bff] hover:underline">
                    Print QR
                  </Link>
                </div>
              ) : null}
            </div>
            {menuQr ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={`/owner/qr/${menuQr.id}/png`}
                alt=""
                width={72}
                height={72}
                className="h-[72px] w-[72px] rounded-lg border border-[#e6ebf4] bg-white p-1"
              />
            ) : null}
          </div>
        </section>
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1.5fr)_minmax(280px,0.8fr)]">
        <OwnerCategoryTable
          rows={categories.map((category) => ({
            id: category.id,
            name: category.name,
            image: category.image,
            shown: dishes.filter((dish) => dish.categoryId === category.id && dish.available).length,
          }))}
        />
        <section className="rounded-xl border border-[#e6ebf4] bg-white p-4 shadow-[0_1px_2px_rgba(11,31,68,0.04)]">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-sans text-sm font-semibold text-[#0b1f44]">Table menu QR code</h2>
            {menuQr ? (
              <Link href="/owner/qr" className="text-sm font-medium text-[#2f6bff] hover:underline">
                Open QR
              </Link>
            ) : null}
          </div>
          {menuQr ? (
            <div className="mt-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/owner/qr/${menuQr.id}/png`}
                alt={`Menu QR for ${restaurant.name}`}
                width={168}
                height={168}
                className="mx-auto h-[168px] w-[168px] rounded-lg border border-[#e6ebf4] bg-white p-2"
              />
              <p className="mt-4 text-sm leading-6 text-[#5b6b80]">
                Print this code and put it on every table. The menu is the same everywhere.
              </p>
              <Link href="/owner/qr/print" className={`${solidButton} mt-4 w-full`}>
                Print QR code
              </Link>
            </div>
          ) : (
            <p className="mt-4 text-sm leading-6 text-[#5b6b80]">
              The QR is created when Scanora approves the restaurant.
            </p>
          )}
        </section>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Link href="/owner/categories" className="rounded-xl border border-[#e6ebf4] bg-white px-4 py-4 shadow-[0_1px_2px_rgba(11,31,68,0.04)] hover:border-[#c5d2ea]">
          <p className="text-sm font-semibold text-[#0b1f44]">Categories</p>
          <p className="mt-1 text-sm leading-6 text-[#5b6b80]">Choose a photo and save a category.</p>
        </Link>
        <Link href="/owner/menu" className="rounded-xl border border-[#e6ebf4] bg-white px-4 py-4 shadow-[0_1px_2px_rgba(11,31,68,0.04)] hover:border-[#c5d2ea]">
          <p className="text-sm font-semibold text-[#0b1f44]">Update menu</p>
          <p className="mt-1 text-sm leading-6 text-[#5b6b80]">Change a price or hide a dish.</p>
        </Link>
        <Link href="/owner/qr" className="rounded-xl border border-[#e6ebf4] bg-white px-4 py-4 shadow-[0_1px_2px_rgba(11,31,68,0.04)] hover:border-[#c5d2ea]">
          <p className="text-sm font-semibold text-[#0b1f44]">Print QR</p>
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

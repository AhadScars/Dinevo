import Link from "next/link";
import { PageHeader, StatusPill, primaryButton } from "@/components/ui";
import { listRestaurants } from "@/lib/db/repo";
import { formatDay } from "@/lib/dates";
import { isStatus, type RestaurantStatus } from "@/lib/status";

export const metadata = { title: "Restaurants" };

const filters: { label: string; status?: RestaurantStatus }[] = [
  { label: "All" },
  { label: "Pending", status: "pending" },
  { label: "Active", status: "active" },
  { label: "Suspended", status: "suspended" },
  { label: "Expired", status: "expired" },
  { label: "Rejected", status: "rejected" },
];

export default async function RestaurantsPage(props: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await props.searchParams;
  const filter = status && isStatus(status) ? status : undefined;
  const rows = await listRestaurants(filter);

  return (
    <div>
      <PageHeader title="Restaurants" text="The username is the login you gave this restaurant." />
      <div className="mt-4">
        <Link href="/admin/restaurants/new" className={primaryButton}>
          Add restaurant
        </Link>
      </div>
      <div className="mt-4 flex flex-wrap gap-2 text-sm">
        {filters.map((item) => {
          const href = item.status ? `/admin/restaurants?status=${item.status}` : "/admin/restaurants";
          const on = filter === item.status;
          return (
            <Link
              key={item.label}
              href={href}
              className={`rounded-full px-3 py-1 text-xs font-semibold ${on ? "bg-[#ffd54a] text-[#6e1228]" : "bg-white text-[#4a3428]"}`}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
      {rows.length === 0 ? (
        <p className="mt-8 text-sm text-muted">No restaurants in this list.</p>
      ) : (
        <ul className="mt-6 divide-y divide-[#f0dcc0] overflow-hidden rounded-2xl border border-[#f3e0b8] bg-[#fff6e8] shadow-[0_8px_18px_rgba(122,21,48,0.06)]">
          {rows.map((restaurant) => (
            <li key={restaurant.id} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-[#fff1d2]">
              <div>
                <Link href={`/admin/restaurants/${restaurant.id}`} className="font-medium hover:text-olive">
                  {restaurant.name}
                </Link>
                <p className="text-sm text-muted">
                  @{restaurant.username} · {restaurant.ownerName} · {restaurant.city}
                  {restaurant.planEndsAt ? ` · through ${formatDay(restaurant.planEndsAt)}` : ""}
                </p>
              </div>
              <StatusPill status={restaurant.status} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

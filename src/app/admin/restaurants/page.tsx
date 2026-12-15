import Link from "next/link";
import { ConsoleHeader, StatusPill, primaryButton } from "@/components/ui";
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
      <ConsoleHeader
        title="Restaurants"
        text="The username is the login you gave this restaurant."
        extra={
          <Link href="/admin/restaurants/new" className={primaryButton}>
            Add restaurant
          </Link>
        }
      />
      <div className="mt-5 flex flex-wrap gap-2 text-sm">
        {filters.map((item) => {
          const href = item.status ? `/admin/restaurants?status=${item.status}` : "/admin/restaurants";
          const on = filter === item.status;
          return (
            <Link
              key={item.label}
              href={href}
              className={`rounded-full border px-3 py-1 text-xs font-semibold ${on ? "border-[#0b1f44] bg-[#0b1f44] text-white" : "border-[#e6ebf4] bg-white text-[#3d4d66] hover:border-[#c5d2ea]"}`}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
      {rows.length === 0 ? (
        <p className="mt-8 text-sm text-muted">No restaurants in this list.</p>
      ) : (
        <ul className="mt-5 divide-y divide-[#e6ebf4] overflow-hidden rounded-2xl border border-[#e6ebf4] bg-white shadow-[0_1px_2px_rgba(11,31,68,0.04)]">
          {rows.map((restaurant) => (
            <li key={restaurant.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 transition-colors hover:bg-[#f7f9fd]">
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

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
              className={`rounded-md border px-3 py-1.5 text-sm font-medium ${on ? "border-[#0b1f44] bg-[#0b1f44] text-white" : "border-[#e6ebf4] bg-white text-[#3d4d66] hover:border-[#c5d2ea]"}`}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
      {rows.length === 0 ? (
        <p className="mt-8 text-sm text-muted">No restaurants in this list.</p>
      ) : (
        <div className="mt-5 overflow-x-auto rounded-xl border border-[#e6ebf4] bg-white shadow-[0_1px_2px_rgba(11,31,68,0.04)]">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="border-b border-[#e6ebf4] text-[11px] tracking-[0.12em] text-[#5b6b80] uppercase">
                <th className="px-4 py-3 font-medium">Restaurant</th>
                <th className="px-4 py-3 font-medium">Owner</th>
                <th className="px-4 py-3 font-medium">City</th>
                <th className="px-4 py-3 font-medium">Valid through</th>
                <th className="px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((restaurant) => (
                <tr key={restaurant.id} className="border-b border-[#e6ebf4] last:border-0 hover:bg-[#f7f9fd]">
                  <td className="px-4 py-3">
                    <Link href={`/admin/restaurants/${restaurant.id}`} className="font-medium text-[#0b1f44] hover:underline">
                      {restaurant.name}
                    </Link>
                    <p className="text-xs text-[#5b6b80]">@{restaurant.username}</p>
                  </td>
                  <td className="px-4 py-3 text-[#3d4d66]">{restaurant.ownerName}</td>
                  <td className="px-4 py-3 text-[#3d4d66]">{restaurant.city}</td>
                  <td className="px-4 py-3 text-[#5b6b80]">{restaurant.planEndsAt ? formatDay(restaurant.planEndsAt) : "Not set"}</td>
                  <td className="px-4 py-3">
                    <StatusPill status={restaurant.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

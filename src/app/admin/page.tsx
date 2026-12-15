import Link from "next/link";
import { Card, ConsoleHeader, StatusPill, primaryButton, quietButton } from "@/components/ui";
import { listPlans, listRestaurants, restaurantCounts, restaurantIdsWithMenuQr, shownDishCounts } from "@/lib/db/repo";
import { daysUntil, endsWithinDays, formatDay, todayIST } from "@/lib/dates";
import { isEmptyOpenMenu } from "@/lib/status";

export const metadata = { title: "Dashboard" };

const stats = [
  { key: "total", label: "Registered", hint: "Accounts on Dinevo", href: "/admin/restaurants" },
  { key: "active", label: "Active", hint: "Menus that can open", href: "/admin/restaurants?status=active" },
  { key: "pending", label: "Pending", hint: "Waiting for approval", href: "/admin/restaurants?status=pending" },
  { key: "suspended", label: "Suspended", hint: "Access paused", href: "/admin/restaurants?status=suspended" },
  { key: "expired", label: "Expired", hint: "Plan date has passed", href: "/admin/restaurants?status=expired" },
] as const;

export default async function AdminHomePage() {
  const today = todayIST();
  const counts = await restaurantCounts();
  const restaurants = await listRestaurants();
  const plans = await listPlans();
  const shownDishes = await shownDishCounts();
  const withQr = await restaurantIdsWithMenuQr();
  const pending = restaurants.filter((restaurant) => restaurant.status === "pending");
  const ending = restaurants
    .filter((restaurant) => restaurant.status === "active" && endsWithinDays(restaurant.planEndsAt, today, 7))
    .sort((a, b) => (a.planEndsAt ?? "").localeCompare(b.planEndsAt ?? "") || a.name.localeCompare(b.name));
  const emptyMenus = restaurants
    .filter((restaurant) =>
      isEmptyOpenMenu(
        restaurant.status,
        restaurant.planStartsAt,
        restaurant.planEndsAt,
        today,
        withQr.has(restaurant.id),
        shownDishes.get(restaurant.id) ?? 0,
      ),
    )
    .sort((a, b) => a.name.localeCompare(b.name));
  const recent = restaurants.slice(0, 8);
  const onPlan = new Map<string, number>();
  for (const restaurant of restaurants) {
    if (!restaurant.planId) continue;
    onPlan.set(restaurant.planId, (onPlan.get(restaurant.planId) ?? 0) + 1);
  }

  return (
    <div className="grid gap-6">
      <ConsoleHeader
        kicker={`Super admin · ${formatDay(today)}`}
        title="Overview"
        extra={
          <>
            <Link href="/admin/restaurants?status=pending" className={primaryButton}>
              Review pending{counts.pending > 0 ? ` · ${counts.pending}` : ""}
            </Link>
            <Link href="/admin/plans" className={quietButton}>
              Manage plans
            </Link>
          </>
        }
      />

      <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {stats.map((stat) => (
          <Link key={stat.key} href={stat.href} className="block h-full rounded-2xl border border-[#e6ebf4] bg-white px-4 py-5 shadow-[0_1px_2px_rgba(11,31,68,0.04)] hover:border-[#c5d2ea]">
            <p className="text-[11px] tracking-[0.16em] text-[#5b6b80] uppercase">{stat.label}</p>
            <p className="mt-3 font-display text-4xl text-[#0b1f44] tabular-nums">{counts[stat.key]}</p>
            <p className="mt-2 text-xs leading-5 text-[#5b6b80]">{stat.hint}</p>
          </Link>
        ))}
      </div>

      <div className="grid gap-3">
        <h2 className="font-display text-xl tracking-tight text-[#0b1f44]">Needs attention</h2>
        <div className="grid gap-4 lg:grid-cols-3">
          <AttentionList
            title="Pending"
            rows={pending.map((restaurant) => ({
              id: restaurant.id,
              title: restaurant.name,
              detail: `${restaurant.ownerName} · ${restaurant.city} · ${restaurant.phone}`,
              action: "Review",
            }))}
          />
          <AttentionList
            title="Ending in 7 days"
            rows={ending.map((restaurant) => ({
              id: restaurant.id,
              title: restaurant.name,
              detail: `${restaurant.city} · ${formatDay(restaurant.planEndsAt ?? "")} · ${daysLeftLabel(daysUntil(today, restaurant.planEndsAt ?? today))}`,
              action: "Renew",
            }))}
          />
          <AttentionList
            title="Menu is empty"
            rows={emptyMenus.map((restaurant) => ({
              id: restaurant.id,
              title: restaurant.name,
              detail: `${restaurant.city} · ${restaurant.phone}`,
              action: "Open",
            }))}
          />
        </div>
      </div>

      <Card>
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="font-display text-xl tracking-tight text-[#0b1f44]">Plans</h2>
          <Link href="/admin/plans" className="text-sm text-olive">
            Edit
          </Link>
        </div>
        {plans.length === 0 ? (
          <p className="mt-4 text-sm leading-6 text-muted">Create a plan before you approve a restaurant.</p>
        ) : (
          <ul className="mt-4 divide-y divide-line">
            {plans.map((plan) => (
              <li key={plan.id} className="py-3">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="font-medium">{plan.name}</p>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${plan.active ? "bg-[#0b1f44] text-white" : "bg-[#f4f6fb] text-[#5b6b80]"}`}
                  >
                    {plan.active ? "On" : "Off"}
                  </span>
                </div>
                <p className="mt-1 text-sm text-muted">
                  {plan.durationDays} days · {onPlan.get(plan.id) ?? 0} restaurants
                  {plan.note ? ` · ${plan.note}` : ""}
                </p>
              </li>
            ))}
          </ul>
        )}
      </Card>

      <Card>
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="font-display text-xl tracking-tight text-[#0b1f44]">Restaurants</h2>
          <Link href="/admin/restaurants" className="text-sm text-olive">
            View all
          </Link>
        </div>
        {recent.length === 0 ? (
          <p className="mt-4 text-sm text-muted">No restaurants yet.</p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="text-xs tracking-wide text-muted uppercase">
                <tr className="border-b border-line bg-[#ffffff] text-[#0b1f44]">
                  <th className="py-2 pr-3 font-medium">Restaurant</th>
                  <th className="py-2 pr-3 font-medium">Owner</th>
                  <th className="py-2 pr-3 font-medium">City</th>
                  <th className="py-2 pr-3 font-medium">Valid through</th>
                  <th className="py-2 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {recent.map((restaurant) => (
                  <tr key={restaurant.id} className="border-b border-line transition-colors last:border-0 hover:bg-[#f4f7ff]">
                    <td className="py-3 pr-3">
                      <Link href={`/admin/restaurants/${restaurant.id}`} className="font-medium hover:text-olive">
                        {restaurant.name}
                      </Link>
                      <p className="text-xs text-muted">@{restaurant.username}</p>
                    </td>
                    <td className="py-3 pr-3">{restaurant.ownerName}</td>
                    <td className="py-3 pr-3">{restaurant.city}</td>
                    <td className="py-3 pr-3 text-muted">
                      {restaurant.planEndsAt ? formatDay(restaurant.planEndsAt) : "Not set"}
                    </td>
                    <td className="py-3">
                      <StatusPill status={restaurant.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}

const VISIBLE = 5;

function daysLeftLabel(days: number): string {
  if (days <= 0) return "Ends today";
  if (days === 1) return "1 day left";
  return `${days} days left`;
}

function AttentionList({
  title,
  rows,
}: {
  title: string;
  rows: { id: string; title: string; detail: string; action: string }[];
}) {
  const visible = rows.slice(0, VISIBLE);
  const more = rows.length - visible.length;
  return (
    <Card className="h-full">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="font-display text-lg tracking-tight text-[#0b1f44]">{title}</h2>
        <span className="text-sm tabular-nums text-[#5b6b80]">{rows.length}</span>
      </div>
      {rows.length === 0 ? (
        <p className="mt-4 text-sm text-muted">None</p>
      ) : (
        <ul className="mt-4 divide-y divide-line">
          {visible.map((row) => (
            <li key={row.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
              <div>
                <p className="font-medium">{row.title}</p>
                <p className="text-sm text-muted">{row.detail}</p>
              </div>
              <Link href={`/admin/restaurants/${row.id}`} className={quietButton}>
                {row.action}
              </Link>
            </li>
          ))}
        </ul>
      )}
      {more > 0 ? <p className="mt-3 text-xs text-muted">{more} more</p> : null}
    </Card>
  );
}

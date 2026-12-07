import Link from "next/link";
import { OwnerMenuBoard } from "@/components/owner-menu-board";
import { Notice, PageHeader } from "@/components/ui";
import { listCategories, listItems } from "@/lib/db/repo";
import { formatDay, todayIST } from "@/lib/dates";
import { requireOwnerPage } from "@/lib/guards";
import { canManageMenu, ownerBlockMessage } from "@/lib/status";

export const metadata = { title: "Menu" };

export default async function MenuPage() {
  const restaurant = await requireOwnerPage();
  const today = todayIST();
  const open = canManageMenu(restaurant.status, restaurant.planStartsAt, restaurant.planEndsAt, today);
  const message = ownerBlockMessage(
    restaurant.status,
    restaurant.planStartsAt,
    restaurant.planEndsAt,
    today,
    formatDay,
  );
  const categories = await listCategories(restaurant.id);
  const items = await listItems(restaurant.id);

  return (
    <div className="grid w-full min-w-0 gap-4">
      <PageHeader center title="Menu" text="Name and price are required. Serving sizes and a description are optional." />
      {message ? <Notice tone="warn">{message}</Notice> : null}
      {categories.length === 0 ? (
        <p className="text-center text-sm text-muted">
          No categories yet.{" "}
          <Link href="/owner/categories" className="font-semibold text-[#0b1f44]">
            Add a category
          </Link>{" "}
          first.
        </p>
      ) : (
        <OwnerMenuBoard
          categories={categories.map((category) => ({ id: category.id, name: category.name, image: category.image }))}
          items={items}
          open={open}
        />
      )}
    </div>
  );
}

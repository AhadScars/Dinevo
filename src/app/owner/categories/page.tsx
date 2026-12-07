import { CategoryBoard } from "@/components/category-board";
import { NewCategoryForm } from "@/components/new-category-form";
import { Card, Notice, PageHeader } from "@/components/ui";
import { listCategories } from "@/lib/db/repo";
import { formatDay, todayIST } from "@/lib/dates";
import { requireOwnerPage } from "@/lib/guards";
import { canManageMenu, ownerBlockMessage } from "@/lib/status";

export const metadata = { title: "Categories" };

export default async function CategoriesPage() {
  const restaurant = await requireOwnerPage();
  const today = todayIST();
  const open = canManageMenu(restaurant.status, restaurant.planStartsAt, restaurant.planEndsAt, today);
  const message = ownerBlockMessage(restaurant.status, restaurant.planStartsAt, restaurant.planEndsAt, today, formatDay);
  const categories = await listCategories(restaurant.id);

  return (
    <div className="grid w-full min-w-0 gap-4">
      <PageHeader center title="Categories" text="Choose a photo, name the category, and save it." />
      {message ? <Notice tone="warn">{message}</Notice> : null}
      {open ? (
        <Card tone="menu" className="w-full min-w-0">
          <h2 className="text-center text-lg font-semibold text-[#0b1f44]">New category</h2>
          <NewCategoryForm />
        </Card>
      ) : null}
      <Card tone="menu" className="w-full min-w-0">
        <h2 className="text-center text-lg font-semibold text-[#0b1f44]">Saved categories</h2>
        <div className="mt-4">
          <CategoryBoard
            open={open}
            categories={categories.map((category) => ({ id: category.id, name: category.name, image: category.image }))}
          />
        </div>
      </Card>
    </div>
  );
}

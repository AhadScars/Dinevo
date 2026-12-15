import { CategoryBoard } from "@/components/category-board";
import { NewCategoryForm } from "@/components/new-category-form";
import { Card, ConsoleHeader, Notice, panelTitle } from "@/components/ui";
import { listCategories, listItems } from "@/lib/db/repo";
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
  const dishes = await listItems(restaurant.id);

  return (
    <div className="grid w-full min-w-0 gap-6">
      <ConsoleHeader title="Categories" text="Choose a photo, name the category, and save it." />
      {message ? <Notice tone="warn">{message}</Notice> : null}
      {open ? (
        <Card className="w-full min-w-0">
          <h2 className={panelTitle}>New category</h2>
          <NewCategoryForm />
        </Card>
      ) : null}
      <Card className="w-full min-w-0">
        <h2 className={panelTitle}>Saved categories</h2>
        <div className="mt-4">
          <CategoryBoard
            open={open}
            categories={categories.map((category) => ({
              id: category.id,
              name: category.name,
              image: category.image,
              items: dishes.filter((dish) => dish.categoryId === category.id).length,
            }))}
          />
        </div>
      </Card>
    </div>
  );
}

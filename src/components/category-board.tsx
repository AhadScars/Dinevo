import { ActionForm, SubmitButton } from "@/components/forms";
import { Field } from "@/components/ui";
import { menuAction } from "@/lib/actions/owner";

type CategoryRow = { id: string; name: string; image: string | null };

function Photo({ category }: { category: CategoryRow }) {
  if (category.image?.startsWith("/categories/")) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={category.image} alt="" className="h-14 w-14 shrink-0 rounded-full border-2 border-[#2f6bff] object-cover" />
    );
  }
  return (
    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#ffffff] text-sm font-semibold text-[#0b1f44]">
      {category.name.slice(0, 1)}
    </span>
  );
}

export function CategoryBoard({ categories, open }: { categories: CategoryRow[]; open: boolean }) {
  if (categories.length === 0) {
    return <p className="text-center text-sm text-muted">No categories yet. Choose a photo and save one.</p>;
  }

  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {categories.map((category) => (
        <li key={category.id} className="card-lift rounded-2xl border border-[#e5e7eb] bg-white p-3">
          <div className="flex items-center gap-3">
            <Photo category={category} />
            <p className="min-w-0 truncate text-base font-semibold text-[#0b1f44]">{category.name}</p>
          </div>
          {open ? (
            <div className="mt-3 grid gap-2">
              <ActionForm action={menuAction} className="grid grid-cols-[1fr_auto] items-end gap-2">
                <input type="hidden" name="intent" value="rename-category" />
                <input type="hidden" name="id" value={category.id} />
                <Field label="Name" name="name" defaultValue={category.name} />
                <SubmitButton variant="quiet">Save</SubmitButton>
              </ActionForm>
              <div className="flex flex-wrap gap-2">
                <ActionForm action={menuAction}>
                  <input type="hidden" name="intent" value="move-category" />
                  <input type="hidden" name="id" value={category.id} />
                  <input type="hidden" name="direction" value="-1" />
                  <SubmitButton variant="quiet">Up</SubmitButton>
                </ActionForm>
                <ActionForm action={menuAction}>
                  <input type="hidden" name="intent" value="move-category" />
                  <input type="hidden" name="id" value={category.id} />
                  <input type="hidden" name="direction" value="1" />
                  <SubmitButton variant="quiet">Down</SubmitButton>
                </ActionForm>
                <ActionForm action={menuAction}>
                  <input type="hidden" name="intent" value="delete-category" />
                  <input type="hidden" name="id" value={category.id} />
                  <SubmitButton variant="danger">Remove</SubmitButton>
                </ActionForm>
              </div>
            </div>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

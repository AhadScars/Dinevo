import { ActionForm, SubmitButton } from "@/components/forms";
import { Card, Field, TextArea } from "@/components/ui";
import { settingsAction } from "@/lib/actions/owner";
import { requireOwnerPage } from "@/lib/guards";

export const metadata = { title: "Settings" };

const tight =
  "grid grid-cols-2 gap-x-2 gap-y-1.5 [&_input]:min-w-0 [&_input]:!py-1 [&_label]:min-w-0 [&_label>span]:!mb-0.5 [&_label>span]:!text-xs [&_textarea]:!min-h-10 [&_textarea]:!py-1 [&_textarea]:!text-sm";

export default async function SettingsPage() {
  const restaurant = await requireOwnerPage();

  return (
    <div className="mx-auto grid w-full max-w-3xl gap-2">
      <header className="flex items-baseline justify-between gap-2">
        <h1 className="font-sans text-lg font-semibold text-[#0b1f44]">Settings</h1>
        <p className="min-w-0 truncate text-xs text-[#3d4d66]">@{restaurant.username}</p>
      </header>
      <Card tone="menu" className="!p-2.5 sm:!p-4">
        <ActionForm action={settingsAction} className={tight}>
          <input type="hidden" name="intent" value="profile" />
          <div className="col-span-2">
            <Field label="Name" name="name" defaultValue={restaurant.name} required />
          </div>
          <div className="col-span-2">
            <Field label="Address" name="address" defaultValue={restaurant.address} required />
          </div>
          <Field label="City" name="city" defaultValue={restaurant.city} required />
          <Field label="Phone" name="phone" defaultValue={restaurant.phone} required />
          <div className="col-span-2">
            <Field label="GSTIN (optional)" name="gstNumber" defaultValue={restaurant.gstNumber ?? ""} />
          </div>
          <div className="col-span-2">
            <TextArea label="Welcome line (optional)" name="welcome" defaultValue={restaurant.welcome ?? ""} />
          </div>
          <div className="col-span-2">
            <SubmitButton>Save</SubmitButton>
          </div>
        </ActionForm>
      </Card>
      <Card tone="menu" className="!p-2.5 sm:!p-4">
        <details className="group">
          <summary className="cursor-pointer text-sm font-semibold text-[#0b1f44]">Change password</summary>
          <ActionForm action={settingsAction} className={`mt-3 ${tight}`}>
            <input type="hidden" name="intent" value="password" />
            <div className="col-span-2">
              <Field label="Current password" name="current" type="password" autoComplete="current-password" required />
            </div>
            <div className="col-span-2">
              <Field label="New password" name="next" type="password" autoComplete="new-password" required />
            </div>
            <div className="col-span-2">
              <SubmitButton>Save password</SubmitButton>
            </div>
          </ActionForm>
        </details>
      </Card>
    </div>
  );
}

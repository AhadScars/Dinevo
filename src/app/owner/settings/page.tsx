import { ActionForm, SubmitButton } from "@/components/forms";
import { Card, Field, PageHeader, TextArea } from "@/components/ui";
import { settingsAction } from "@/lib/actions/owner";
import { requireOwnerPage } from "@/lib/guards";

export const metadata = { title: "Settings" };

export default async function SettingsPage() {
  const restaurant = await requireOwnerPage();

  return (
    <div className="grid w-full gap-4">
      <PageHeader center title="Settings" text="These details appear on the menu. The username is the login and stays fixed." />
      <Card tone="menu" className="w-full">
        <h2 className="text-center text-lg font-semibold text-[#7a1530]">Restaurant</h2>
        <p className="mt-1 text-center text-sm text-muted">Username: {restaurant.username}. This is the login and cannot be changed.</p>
        <ActionForm action={settingsAction} className="mt-4 grid gap-3">
          <input type="hidden" name="intent" value="profile" />
          <Field label="Name" name="name" defaultValue={restaurant.name} required />
          <Field label="Address" name="address" defaultValue={restaurant.address} required hint="Shown on the menu." />
          <Field label="City" name="city" defaultValue={restaurant.city} required />
          <Field label="Phone" name="phone" defaultValue={restaurant.phone} required />
          <Field label="GSTIN" name="gstNumber" defaultValue={restaurant.gstNumber ?? ""} hint="15 characters. Optional. Shown on the menu." />
          <TextArea
            label="Welcome line"
            name="welcome"
            defaultValue={restaurant.welcome ?? ""}
            hint="Shown under the restaurant name. Leave it blank to hide it."
          />
          <SubmitButton>Save</SubmitButton>
        </ActionForm>
      </Card>
      <Card tone="menu" className="w-full">
        <h2 className="text-center text-lg font-semibold text-[#7a1530]">Password</h2>
        <ActionForm action={settingsAction} className="mt-4 grid gap-3">
          <input type="hidden" name="intent" value="password" />
          <Field label="Current password" name="current" type="password" autoComplete="current-password" required />
          <Field label="New password" name="next" type="password" autoComplete="new-password" required />
          <SubmitButton>Change password</SubmitButton>
        </ActionForm>
      </Card>
    </div>
  );
}

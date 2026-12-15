import { ActionForm, SubmitButton } from "@/components/forms";
import { Card, ConsoleHeader, Field, TextArea, panelTitle, quietButton } from "@/components/ui";
import { settingsAction } from "@/lib/actions/owner";
import { requireOwnerPage } from "@/lib/guards";

export const metadata = { title: "Settings" };

export default async function SettingsPage() {
  const restaurant = await requireOwnerPage();

  return (
    <div className="grid w-full max-w-3xl gap-6">
      <ConsoleHeader title="Settings" text="Name, address, phone, GSTIN, and the welcome line." />
      <Card>
        <h2 className={panelTitle}>Restaurant profile</h2>
        <ActionForm action={settingsAction} className="mt-4 grid gap-4 sm:grid-cols-2">
          <input type="hidden" name="intent" value="profile" />
          <div className="sm:col-span-2">
            <Field label="Restaurant name" name="name" defaultValue={restaurant.name} required />
          </div>
          <div className="sm:col-span-2">
            <Field label="Address" name="address" defaultValue={restaurant.address} required />
          </div>
          <Field label="City" name="city" defaultValue={restaurant.city} required />
          <Field label="Phone number" name="phone" defaultValue={restaurant.phone} required />
          <div className="sm:col-span-2">
            <Field label="GSTIN (optional)" name="gstNumber" defaultValue={restaurant.gstNumber ?? ""} />
          </div>
          <div className="sm:col-span-2">
            <TextArea label="Welcome line (optional)" name="welcome" defaultValue={restaurant.welcome ?? ""} />
          </div>
          <div className="flex flex-wrap items-center gap-2 sm:col-span-2">
            <SubmitButton>Save changes</SubmitButton>
            <button type="reset" className={quietButton}>
              Discard
            </button>
          </div>
        </ActionForm>
      </Card>
      <Card>
        <h2 className={panelTitle}>Password</h2>
        <p className="mt-1 text-sm text-muted">Enter the current password, then choose a new one.</p>
        <ActionForm action={settingsAction} className="mt-4 grid max-w-sm gap-4">
          <input type="hidden" name="intent" value="password" />
          <Field label="Current password" name="current" type="password" autoComplete="current-password" required />
          <Field label="New password" name="next" type="password" autoComplete="new-password" required />
          <SubmitButton>Save password</SubmitButton>
        </ActionForm>
      </Card>
    </div>
  );
}

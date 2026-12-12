import { ActionForm, SubmitButton } from "@/components/forms";
import { Card, Field, PageHeader } from "@/components/ui";
import { planAction } from "@/lib/actions/admin";
import { listPlans } from "@/lib/db/repo";

export const metadata = { title: "Plans" };

export default async function PlansPage() {
  const plans = await listPlans();

  return (
    <div className="grid gap-6">
      <PageHeader title="Plans" text="Name the plan and set how many days it lasts. Payment stays outside Dinevo." />
      <Card tone="menu">
        <h2 className="font-display text-lg">New plan</h2>
        <ActionForm action={planAction} className="mt-4 grid gap-3 sm:grid-cols-2">
          <input type="hidden" name="intent" value="create" />
          <Field label="Name" name="name" required />
          <Field label="Duration (days)" name="durationDays" type="number" min={1} max={3650} required />
          <Field label="Note" name="note" hint="For example ₹2000 a year. For your records only." />
          <div className="flex items-end">
            <SubmitButton>Create plan</SubmitButton>
          </div>
        </ActionForm>
      </Card>
      {plans.length === 0 ? <p className="text-sm text-muted">No plans yet.</p> : null}
      {plans.map((plan) => (
        <Card key={plan.id} tone="menu">
          <ActionForm action={planAction} className="grid gap-3 sm:grid-cols-2">
            <input type="hidden" name="intent" value="update" />
            <input type="hidden" name="planId" value={plan.id} />
            <Field label="Name" name="name" defaultValue={plan.name} required />
            <Field label="Duration (days)" name="durationDays" type="number" min={1} max={3650} defaultValue={String(plan.durationDays)} required />
            <Field label="Note" name="note" defaultValue={plan.note ?? ""} />
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" name="active" value="1" defaultChecked={plan.active} />
              Show this plan when approving a restaurant
            </label>
            <SubmitButton>Save</SubmitButton>
          </ActionForm>
          <ActionForm action={planAction} className="mt-3">
            <input type="hidden" name="intent" value="delete" />
            <input type="hidden" name="planId" value={plan.id} />
            <SubmitButton variant="danger">Remove</SubmitButton>
          </ActionForm>
        </Card>
      ))}
    </div>
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";
import { ActionForm, SubmitButton } from "@/components/forms";
import { ValidityFields } from "@/components/validity-fields";
import { Card, Notice, PosterBanner, StatusPill } from "@/components/ui";
import { accessAction } from "@/lib/actions/admin";
import { getPlan, getRestaurant, listPlans } from "@/lib/db/repo";
import { formatDay, formatStamp } from "@/lib/dates";

export const metadata = { title: "Restaurant" };

export default async function RestaurantDetailPage(props: { params: Promise<{ id: string }> }) {
  const { id } = await props.params;
  const restaurant = await getRestaurant(id);
  if (!restaurant) notFound();
  const plans = await listPlans();
  const current = restaurant.planId ? await getPlan(restaurant.planId) : null;
  const choices = plans.filter((plan) => plan.active || plan.id === restaurant.planId);

  return (
    <div className="grid gap-6">
      <PosterBanner
        kicker={<Link href="/admin/restaurants">Restaurants</Link>}
        title={restaurant.name}
        text={restaurant.city}
        extra={<StatusPill status={restaurant.status} />}
      />

      <Card tone="menu">
        <dl className="grid gap-3 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-muted">Owner</dt>
            <dd>{restaurant.ownerName}</dd>
          </div>
          <div>
            <dt className="text-muted">Address</dt>
            <dd>{restaurant.address || "Not set"}</dd>
          </div>
          <div>
            <dt className="text-muted">Phone</dt>
            <dd>{restaurant.phone}</dd>
          </div>
          <div>
            <dt className="text-muted">GSTIN</dt>
            <dd>{restaurant.gstNumber || "Not set"}</dd>
          </div>
          <div>
            <dt className="text-muted">Username</dt>
            <dd>{restaurant.username}</dd>
          </div>
          <div>
            <dt className="text-muted">Registered</dt>
            <dd>{formatStamp(restaurant.createdAt)}</dd>
          </div>
          <div>
            <dt className="text-muted">Plan</dt>
            <dd>{current ? current.name : "Not assigned"}</dd>
          </div>
          <div>
            <dt className="text-muted">Validity</dt>
            <dd>
              {restaurant.planStartsAt && restaurant.planEndsAt
                ? `${formatDay(restaurant.planStartsAt)} to ${formatDay(restaurant.planEndsAt)}`
                : "Not set"}
            </dd>
          </div>
        </dl>
      </Card>

      <Card tone="menu">
        <h2 className="font-sans text-xl font-semibold text-[#7a1530]">Plan and validity</h2>
        <p className="mt-1 text-sm text-muted">Dinevo does not collect payment. This only sets access.</p>
        {choices.length === 0 ? (
          <div className="mt-4">
            <Notice tone="warn">
              Create <Link href="/admin/plans" className="underline">a plan</Link> before you approve.
            </Notice>
          </div>
        ) : null}
        <ActionForm action={accessAction} className="mt-4 grid gap-4">
          <input type="hidden" name="restaurantId" value={restaurant.id} />
          {choices.length > 0 ? (
            <ValidityFields
              plans={choices}
              defaultPlanId={restaurant.planId}
              defaultStart={restaurant.planStartsAt}
              defaultEnd={restaurant.planEndsAt}
            />
          ) : null}
          <div className="flex flex-wrap gap-2">
            <SubmitButton name="intent" value="activate">
              Mark active
            </SubmitButton>
            <SubmitButton name="intent" value="suspend" variant="quiet">
              Suspend
            </SubmitButton>
            <SubmitButton name="intent" value="reject" variant="danger">
              Reject
            </SubmitButton>
          </div>
        </ActionForm>
      </Card>
    </div>
  );
}

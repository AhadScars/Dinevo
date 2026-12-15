import Link from "next/link";
import { notFound } from "next/navigation";
import { CopyButton } from "@/components/copy-button";
import { ActionForm, SubmitButton } from "@/components/forms";
import { ValidityFields } from "@/components/validity-fields";
import { Card, ConsoleHeader, Field, Notice, StatusPill, panelTitle, quietButton } from "@/components/ui";
import { accessAction, ownerPasswordAction } from "@/lib/actions/admin";
import { getMenuQr, getPlan, getRestaurant, listPlans, readSavedPassword } from "@/lib/db/repo";
import { formatDay, formatStamp } from "@/lib/dates";
import { readEnv } from "@/lib/env";

export const metadata = { title: "Restaurant" };

export default async function RestaurantDetailPage(props: { params: Promise<{ id: string }> }) {
  const { id } = await props.params;
  const restaurant = await getRestaurant(id);
  if (!restaurant) notFound();
  const plans = await listPlans();
  const current = restaurant.planId ? await getPlan(restaurant.planId) : null;
  const choices = plans.filter((plan) => plan.active || plan.id === restaurant.planId);
  const env = readEnv();
  const savedPassword = await readSavedPassword(restaurant.id);
  const code = await getMenuQr(restaurant.id);
  const menuUrl = env.ok && code ? `${env.appUrl}/m/${code.token}` : "";

  return (
    <div className="grid gap-6">
      <ConsoleHeader
        kicker={<Link href="/admin/restaurants" className="hover:text-[#0b1f44]">Restaurants</Link>}
        title={restaurant.name}
        text={restaurant.city}
        extra={<StatusPill status={restaurant.status} />}
      />

      <Card>
        <dl className="grid gap-3 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-[11px] tracking-[0.12em] text-[#5b6b80] uppercase">Owner</dt>
            <dd>{restaurant.ownerName}</dd>
          </div>
          <div>
            <dt className="text-[11px] tracking-[0.12em] text-[#5b6b80] uppercase">Address</dt>
            <dd>{restaurant.address || "Not set"}</dd>
          </div>
          <div>
            <dt className="text-[11px] tracking-[0.12em] text-[#5b6b80] uppercase">Phone</dt>
            <dd>{restaurant.phone}</dd>
          </div>
          <div>
            <dt className="text-[11px] tracking-[0.12em] text-[#5b6b80] uppercase">GSTIN</dt>
            <dd>{restaurant.gstNumber || "Not set"}</dd>
          </div>
          <div>
            <dt className="text-[11px] tracking-[0.12em] text-[#5b6b80] uppercase">Username</dt>
            <dd>{restaurant.username}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-[11px] tracking-[0.12em] text-[#5b6b80] uppercase">Password</dt>
            <dd className="mt-1 break-all font-mono text-base">
              {savedPassword ? (
                <span className="inline-flex flex-wrap items-center gap-2">
                  <span>{savedPassword}</span>
                  <CopyButton value={savedPassword} label="Copy password" />
                </span>
              ) : (
                <span className="font-sans text-sm text-muted">
                  Not saved yet. It shows here after you set a password, or after the owner changes it.
                </span>
              )}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] tracking-[0.12em] text-[#5b6b80] uppercase">Registered</dt>
            <dd>{formatStamp(restaurant.createdAt)}</dd>
          </div>
          <div>
            <dt className="text-[11px] tracking-[0.12em] text-[#5b6b80] uppercase">Plan</dt>
            <dd>{current ? current.name : "Not assigned"}</dd>
          </div>
          <div>
            <dt className="text-[11px] tracking-[0.12em] text-[#5b6b80] uppercase">Validity</dt>
            <dd>
              {restaurant.planStartsAt && restaurant.planEndsAt
                ? `${formatDay(restaurant.planStartsAt)} to ${formatDay(restaurant.planEndsAt)}`
                : "Not set"}
            </dd>
          </div>
        </dl>
      </Card>

      <Card>
        <h2 className={panelTitle}>Set a new password</h2>
        <p className="mt-1 text-sm text-muted">Use this if the owner forgets the login. The password above updates to what you save.</p>
        <ActionForm action={ownerPasswordAction} className="mt-4 grid max-w-sm gap-3">
          <input type="hidden" name="restaurantId" value={restaurant.id} />
          <Field label="New password" name="password" type="password" autoComplete="new-password" required hint="8 to 72 characters." />
          <SubmitButton>Save password</SubmitButton>
        </ActionForm>
      </Card>

      <Card>
        <h2 className={panelTitle}>Menu QR</h2>
        {code ? (
          <div className="mt-4 flex flex-col gap-6 sm:flex-row sm:items-start">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/admin/restaurants/${restaurant.id}/qr`}
              alt={`Menu QR for ${restaurant.name}`}
              width={180}
              height={180}
              className="h-[180px] w-[180px] shrink-0 rounded-lg border border-[#e6ebf4] bg-white p-2"
            />
            <div className="min-w-0">
              <p className="text-sm text-muted">Print this same code for every table.</p>
              <p className="mt-3 max-w-xl break-all font-mono text-xs text-[#5b6b80]">{menuUrl}</p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <CopyButton value={menuUrl} />
                <Link href={`/admin/restaurants/${restaurant.id}/print`} className={quietButton}>
                  Print
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <p className="mt-3 text-sm leading-6 text-muted">The QR is created when this restaurant is approved.</p>
        )}
      </Card>

      <Card>
        <h2 className={panelTitle}>Plan and validity</h2>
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

"use client";

import { useState } from "react";
import { addDays, todayIST } from "@/lib/dates";

export function ValidityFields({
  plans,
  defaultPlanId,
  defaultStart,
  defaultEnd,
}: {
  plans: { id: string; name: string; durationDays: number }[];
  defaultPlanId?: string | null;
  defaultStart?: string | null;
  defaultEnd?: string | null;
}) {
  const firstPlan = defaultPlanId ?? plans[0]?.id ?? "";
  const firstStart = defaultStart || todayIST();
  const firstPlanDays = plans.find((plan) => plan.id === firstPlan)?.durationDays;
  const [planId, setPlanId] = useState(firstPlan);
  const [start, setStart] = useState(firstStart);
  const [end, setEnd] = useState(
    defaultEnd || (firstPlanDays ? addDays(firstStart, firstPlanDays - 1) : ""),
  );

  function apply(nextPlan: string, nextStart: string) {
    const plan = plans.find((item) => item.id === nextPlan);
    setPlanId(nextPlan);
    setStart(nextStart);
    if (plan && nextStart) setEnd(addDays(nextStart, plan.durationDays - 1));
  }

  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <label className="block text-sm">
        Plan
        <select
          name="planId"
          value={planId}
          onChange={(event) => apply(event.target.value, start)}
          className="mt-1 w-full rounded-lg border border-line bg-paper px-3 py-2"
        >
          {plans.map((plan) => (
            <option key={plan.id} value={plan.id}>
              {plan.name} · {plan.durationDays} days
            </option>
          ))}
        </select>
      </label>
      <label className="block text-sm">
        Start
        <input
          type="date"
          name="start"
          value={start}
          onChange={(event) => apply(planId, event.target.value)}
          className="mt-1 w-full rounded-lg border border-line bg-paper px-3 py-2"
        />
      </label>
      <label className="block text-sm">
        End
        <input
          type="date"
          name="end"
          value={end}
          onChange={(event) => setEnd(event.target.value)}
          className="mt-1 w-full rounded-lg border border-line bg-paper px-3 py-2"
        />
      </label>
    </div>
  );
}

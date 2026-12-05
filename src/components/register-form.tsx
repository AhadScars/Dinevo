"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { useActionState } from "react";
import { SubmitButton } from "@/components/forms";
import { Field } from "@/components/ui";
import { registerAction } from "@/lib/actions/auth";

const empty = {
  name: "",
  address: "",
  city: "",
  ownerName: "",
  phone: "",
  gstNumber: "",
  username: "",
  password: "",
};

type Draft = typeof empty;

export function RegisterForm() {
  const [state, formAction] = useActionState(registerAction, {});
  const [draft, setDraft] = useState(empty);
  const [formKey, setFormKey] = useState(0);
  const kept = useRef<Draft>({ ...empty });
  const fields = state.fields;

  useLayoutEffect(() => {
    if (!fields || Object.keys(fields).length === 0) return;
    const next = { ...kept.current };
    for (const name of Object.keys(fields)) {
      if (name in next) next[name as keyof Draft] = "";
    }
    kept.current = next;
    setDraft(next);
    setFormKey((key) => key + 1);
  }, [fields]);

  function set(name: keyof Draft) {
    return (value: string) => {
      const next = { ...kept.current, [name]: value };
      kept.current = next;
      setDraft(next);
    };
  }

  return (
    <form
      key={formKey}
      action={formAction}
      className="grid gap-3 sm:grid-cols-2"
      onSubmit={(event) => {
        const data = new FormData(event.currentTarget);
        const next = { ...empty };
        for (const name of Object.keys(empty) as (keyof Draft)[]) {
          next[name] = String(data.get(name) ?? "");
        }
        kept.current = next;
      }}
    >
      <div className="sm:col-span-2">
        <Field label="Restaurant name" name="name" required value={draft.name} onChange={set("name")} error={fields?.name} />
      </div>
      <div className="sm:col-span-2">
        <Field label="Address" name="address" required value={draft.address} onChange={set("address")} error={fields?.address} />
      </div>
      <Field label="City" name="city" required value={draft.city} onChange={set("city")} error={fields?.city} />
      <Field label="Phone" name="phone" required autoComplete="tel" value={draft.phone} onChange={set("phone")} error={fields?.phone} />
      <Field label="Owner name" name="ownerName" required value={draft.ownerName} onChange={set("ownerName")} error={fields?.ownerName} />
      <Field label="GSTIN" name="gstNumber" value={draft.gstNumber} onChange={set("gstNumber")} error={fields?.gstNumber} hint="Optional." />
      <Field
        label="Username"
        name="username"
        required
        autoComplete="username"
        value={draft.username}
        onChange={set("username")}
        error={fields?.username}
        hint="3–16 characters. This is the login."
      />
      <Field
        label="Password"
        name="password"
        type="password"
        required
        autoComplete="new-password"
        value={draft.password}
        onChange={set("password")}
        error={fields?.password}
        hint="At least 8 characters."
      />
      <div className="sm:col-span-2">
        <SubmitButton className="w-full">Create account</SubmitButton>
      </div>
    </form>
  );
}

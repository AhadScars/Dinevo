"use client";

import { useState } from "react";
import Link from "next/link";
import { ActionForm, SubmitButton } from "@/components/forms";
import { Field, StatusPill } from "@/components/ui";
import { settingsAction } from "@/lib/actions/owner";
import type { RestaurantStatus } from "@/lib/status";

type Draft = {
  name: string;
  address: string;
  city: string;
  phone: string;
  gst: string;
  welcome: string;
};

const WELCOME_MAX = 160;

const saveButton =
  "!inline-flex !items-center !justify-center !gap-1.5 !rounded-lg !bg-[#2f6bff] !px-4 !py-2 !text-sm !font-semibold !text-white hover:!bg-[#1f5bef] disabled:!opacity-60";
const discardButton =
  "inline-flex items-center justify-center rounded-lg border border-[#e6ebf4] bg-white px-4 py-2 text-sm font-medium text-[#3d4d66] hover:bg-[#f8fafc]";
const card = "rounded-xl border border-[#e6ebf4] bg-white p-5 shadow-[0_1px_2px_rgba(11,31,68,0.04)]";

export function OwnerSettings({
  username,
  status,
  planName,
  validLabel,
  daysLabel,
  qrId,
  categories,
  initial,
}: {
  username: string;
  status: RestaurantStatus;
  planName: string | null;
  validLabel: string | null;
  daysLabel: string | null;
  qrId: string | null;
  categories: string[];
  initial: Draft;
}) {
  const [tab, setTab] = useState<"profile" | "password">("profile");
  const [draft, setDraft] = useState<Draft>(initial);
  const [saved, setSaved] = useState<Draft>(initial);

  function set<K extends keyof Draft>(key: K, value: Draft[K]) {
    setDraft((current) => ({ ...current, [key]: value }));
  }

  const dirty = (Object.keys(draft) as (keyof Draft)[]).some((key) => draft[key] !== saved[key]);
  const preview = <MenuPreview draft={draft} categories={categories} />;
  const account = (
    <AccountCard status={status} planName={planName} validLabel={validLabel} daysLabel={daysLabel} qrId={qrId} />
  );

  return (
    <div className="grid gap-5">
      {tab === "profile" ? (
        <ActionForm action={settingsAction} className="grid gap-5" onSuccess={() => setSaved(draft)}>
          <input type="hidden" name="intent" value="profile" />
          <PageHead dirty={dirty} />
          <TabRow tab={tab} onChange={setTab} />
          <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1.7fr)_minmax(300px,0.9fr)]">
            <div className="grid gap-4">
              <section className={card}>
                <h2 className="text-[15px] font-semibold text-[#0b1f44]">Basic information</h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <Field label="Restaurant name" name="name" required value={draft.name} onChange={(value) => set("name", value)} />
                  <label className="block">
                    <span className="mb-1 block text-sm">Username / handle</span>
                    <span className="flex items-center justify-between rounded-lg border border-[#e6ebf4] bg-[#f8fafc] px-3 py-2.5 text-[15px] text-[#5b6b80]">
                      @{username}
                      <LockIcon />
                    </span>
                  </label>
                  <Field
                    label="Primary contact number"
                    name="phone"
                    required
                    value={draft.phone}
                    onChange={(value) => set("phone", value)}
                  />
                  <label className="block sm:col-span-2">
                    <span className="mb-1 block text-sm">Welcome message</span>
                    <span className="relative block">
                      <textarea
                        name="welcome"
                        value={draft.welcome}
                        maxLength={WELCOME_MAX}
                        onChange={(event) => set("welcome", event.target.value)}
                        placeholder="A short line guests read under the restaurant name."
                        className="min-h-24 w-full resize-y rounded-lg border border-line bg-card px-3 py-2.5 pr-16 pb-7 text-[15px] text-ink outline-none focus:border-olive"
                      />
                      <span className="pointer-events-none absolute right-3 bottom-2 text-xs text-[#8b98ab]">
                        {draft.welcome.length} / {WELCOME_MAX}
                      </span>
                    </span>
                    <span className="mt-1 block text-xs text-muted">Appears on the customer digital menu.</span>
                  </label>
                </div>
              </section>

              <section className={card}>
                <h2 className="text-[15px] font-semibold text-[#0b1f44]">Location & address</h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <Field
                      label="Full street address"
                      name="address"
                      required
                      value={draft.address}
                      onChange={(value) => set("address", value)}
                    />
                  </div>
                  <Field label="City / town" name="city" required value={draft.city} onChange={(value) => set("city", value)} />
                </div>
              </section>

              <section className={card}>
                <h2 className="text-[15px] font-semibold text-[#0b1f44]">Tax & legal</h2>
                <div className="mt-4">
                  <Field
                    label="GSTIN (Goods and Services Tax Identification Number)"
                    name="gstNumber"
                    value={draft.gst}
                    onChange={(value) => set("gst", value)}
                    hint="15 characters, or leave this blank."
                  />
                </div>
              </section>

              <div className="flex flex-wrap items-center gap-2">
                <SubmitButton className={saveButton}>
                  <CheckIcon />
                  Save changes
                </SubmitButton>
                <button type="button" className={discardButton} onClick={() => setDraft(saved)}>
                  Discard
                </button>
              </div>
            </div>
            <div className="grid gap-4 xl:sticky xl:top-4">
              {preview}
              {account}
            </div>
          </div>
        </ActionForm>
      ) : (
        <div className="grid gap-5">
          <PageHead />
          <TabRow tab={tab} onChange={setTab} />
          <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1.7fr)_minmax(300px,0.9fr)]">
            <section className={card}>
              <h2 className="text-[15px] font-semibold text-[#0b1f44]">Password</h2>
              <p className="mt-1 text-sm text-[#5b6b80]">Enter the current password, then choose a new one.</p>
              <ActionForm action={settingsAction} className="mt-4 grid max-w-sm gap-4">
                <input type="hidden" name="intent" value="password" />
                <Field label="Current password" name="current" type="password" autoComplete="current-password" required />
                <Field label="New password" name="next" type="password" autoComplete="new-password" required />
                <SubmitButton className={saveButton}>
                  <CheckIcon />
                  Save password
                </SubmitButton>
              </ActionForm>
            </section>
            <div className="grid gap-4 xl:sticky xl:top-4">
              {preview}
              {account}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function PageHead({ dirty }: { dirty?: boolean }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div>
        <h1 className="font-sans text-2xl font-semibold tracking-tight text-[#0b1f44]">Settings</h1>
        <p className="mt-1 max-w-xl text-sm text-[#5b6b80]">
          Manage your restaurant profile, contact details, and the welcome line on the digital menu.
        </p>
      </div>
      {dirty === undefined ? null : (
        <div className="flex flex-wrap items-center gap-3">
          {dirty ? (
            <p className="text-sm font-medium text-[#b45309]">Unsaved changes</p>
          ) : (
            <p className="inline-flex items-center gap-1.5 text-sm font-medium text-[#157a3a]">
              <CheckIcon />
              All changes saved
            </p>
          )}
          <SubmitButton className={saveButton}>
            <CheckIcon />
            Save changes
          </SubmitButton>
        </div>
      )}
    </div>
  );
}

function TabRow({ tab, onChange }: { tab: "profile" | "password"; onChange: (tab: "profile" | "password") => void }) {
  return (
    <div className="flex gap-6 overflow-x-auto border-b border-[#e6ebf4]">
      <TabButton on={tab === "profile"} onClick={() => onChange("profile")} icon={<StoreIcon />}>
        Restaurant profile
      </TabButton>
      <TabButton on={tab === "password"} onClick={() => onChange("password")} icon={<LockIcon />}>
        Password
      </TabButton>
    </div>
  );
}

function MenuPreview({ draft, categories }: { draft: Draft; categories: string[] }) {
  const name = draft.name.trim() || "Restaurant";
  const place = [draft.address.trim(), draft.city.trim()].filter(Boolean).join(", ");
  const initial = name.slice(0, 1).toUpperCase();

  return (
    <section className={card}>
      <h2 className="text-[15px] font-semibold text-[#0b1f44]">Live menu preview</h2>
      <div className="mx-auto mt-4 w-[270px] rounded-[32px] bg-[#0b1f44] p-2 shadow-[0_16px_40px_rgba(11,31,68,0.18)]">
        <div className="overflow-hidden rounded-[26px] bg-white">
          <div className="flex justify-center bg-[#0b1f44] pt-2 pb-1">
            <span className="h-4 w-16 rounded-full bg-black/40" />
          </div>
          <div className="h-20 bg-gradient-to-br from-[#0e2a5c] via-[#1a3d66] to-[#c6a36a]" />
          <div className="px-4 pb-4">
            <span className="-mt-6 grid h-12 w-12 place-items-center rounded-full border-[3px] border-white bg-[#0b1f44] text-base font-semibold text-white">
              {initial}
            </span>
            <p className="mt-2 text-lg font-semibold leading-none text-[#0b1f44]">{name}</p>
            <p className="mt-1 text-[11px] leading-4 text-[#5b6b80]">{[place, draft.phone.trim()].filter(Boolean).join(" · ")}</p>
            {draft.gst.trim() ? <p className="mt-1 text-[10px] tracking-wide text-[#5b6b80]">GSTIN {draft.gst.trim()}</p> : null}
            <p className="mt-3 rounded-xl bg-[#fbf7ef] px-3 py-2 text-center text-[11px] leading-4 text-[#3d4d66]">
              {draft.welcome.trim() || "The welcome line shows here."}
            </p>
            {categories.length > 0 ? (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {categories.slice(0, 3).map((category) => (
                  <span key={category} className="rounded-full border border-[#ead9b0] bg-[#fbf7ef] px-2.5 py-1 text-[10px] font-medium text-[#0b1f44]">
                    {category}
                  </span>
                ))}
              </div>
            ) : (
              <p className="mt-3 text-center text-[11px] text-[#5b6b80]">No categories yet.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function AccountCard({
  status,
  planName,
  validLabel,
  daysLabel,
  qrId,
}: {
  status: RestaurantStatus;
  planName: string | null;
  validLabel: string | null;
  daysLabel: string | null;
  qrId: string | null;
}) {
  return (
    <section className={card}>
      <h2 className="text-[15px] font-semibold text-[#0b1f44]">Account & QR</h2>
      <dl className="mt-4 grid gap-3 text-sm">
        <div className="flex items-start justify-between gap-3">
          <dt className="text-[#5b6b80]">Account status</dt>
          <dd className="text-right">
            {status === "active" ? <span className="font-medium text-[#157a3a]">Active</span> : <StatusPill status={status} />}
            {planName ? <span className="mt-0.5 block text-xs text-[#5b6b80]">{planName}</span> : null}
          </dd>
        </div>
        <div className="flex items-start justify-between gap-3">
          <dt className="text-[#5b6b80]">Valid until</dt>
          <dd className="text-right text-[#0b1f44]">
            {validLabel ?? "Not set"}
            {daysLabel ? <span className="mt-0.5 block text-xs text-[#5b6b80]">{daysLabel}</span> : null}
          </dd>
        </div>
      </dl>
      <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-[#e6ebf4] p-3">
        <div>
          <p className="text-sm font-medium text-[#0b1f44]">Menu QR</p>
          <p className={`mt-1 flex items-center gap-1.5 text-xs font-medium ${qrId ? "text-[#157a3a]" : "text-[#5b6b80]"}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${qrId ? "bg-[#10b981]" : "bg-[#c5d2ea]"}`} />
            {qrId ? "Live & ready" : "Not created"}
          </p>
          {qrId ? (
            <Link href="/owner/qr" className="mt-2 inline-flex text-sm font-medium text-[#2f6bff] hover:underline">
              View QR
            </Link>
          ) : null}
        </div>
        {qrId ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={`/owner/qr/${qrId}/png`} alt="" width={72} height={72} className="h-[72px] w-[72px] rounded-lg border border-[#e6ebf4] bg-white p-1" />
        ) : null}
      </div>
    </section>
  );
}

function TabButton({
  on,
  onClick,
  icon,
  children,
}: {
  on: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`-mb-px inline-flex items-center gap-2 border-b-2 pb-2.5 text-sm font-medium whitespace-nowrap ${on ? "border-[#2f6bff] text-[#2f6bff]" : "border-transparent text-[#5b6b80] hover:text-[#0b1f44]"}`}
    >
      {icon}
      {children}
    </button>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
      <path d="M5 12.5 9.2 17 19 7" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#8b98ab]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
  );
}

function StoreIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M4 10h16v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8Z" />
      <path d="M3 10 5 5h14l2 5" />
      <path d="M9 20v-5h6v5" />
    </svg>
  );
}

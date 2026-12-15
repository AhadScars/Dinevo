import Link from "next/link";
import type { RestaurantStatus } from "@/lib/status";
import { SecretInput } from "./secret-input";

export function QrMark({ className = "h-8 w-8", light = false }: { className?: string; light?: boolean }) {
  const ink = light ? "#ffffff" : "#0b1f44";
  const accent = light ? "#9eb6ff" : "#2f6bff";
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect x="6" y="6" width="16" height="16" rx="2" fill="none" stroke={ink} strokeWidth="2.4" />
      <rect x="10" y="10" width="8" height="8" fill={ink} />
      <rect x="42" y="6" width="16" height="16" rx="2" fill="none" stroke={ink} strokeWidth="2.4" />
      <rect x="46" y="10" width="8" height="8" fill={ink} />
      <rect x="6" y="42" width="16" height="16" rx="2" fill="none" stroke={ink} strokeWidth="2.4" />
      <rect x="10" y="46" width="8" height="8" fill={ink} />
      <rect x="30" y="8" width="4" height="4" fill={accent} />
      <rect x="30" y="16" width="4" height="4" fill={ink} />
      <rect x="38" y="30" width="4" height="4" fill={accent} />
      <rect x="46" y="30" width="4" height="4" fill={ink} />
      <rect x="54" y="30" width="4" height="4" fill={accent} />
      <rect x="30" y="38" width="4" height="4" fill={ink} />
      <rect x="30" y="46" width="4" height="4" fill={accent} />
      <rect x="38" y="46" width="4" height="4" fill={ink} />
      <rect x="46" y="46" width="4" height="4" fill={accent} />
      <rect x="54" y="46" width="4" height="4" fill={ink} />
      <rect x="38" y="54" width="4" height="4" fill={accent} />
      <rect x="46" y="54" width="4" height="4" fill={ink} />
    </svg>
  );
}

export function Wordmark({
  href = "/",
  light = false,
  plain = false,
  compact = false,
  inline = false,
  logo = false,
  name = "Dinevo",
  mark = "Scanora Digital",
  colors,
}: {
  href?: string;
  light?: boolean;
  plain?: boolean;
  compact?: boolean;
  inline?: boolean;
  logo?: boolean;
  name?: string;
  mark?: string;
  colors?: { name: string; mark: string };
}) {
  const tone = colors?.name ?? (light ? "text-white" : "text-[#0b1f44]");
  const markTone = colors?.mark ?? (light ? "text-[#9eb6ff]" : "text-[#5b6b80]");
  if (inline) {
    return (
      <Link href={href} className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap">
        {logo ? (
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-[#e5e7eb] bg-white">
            <QrMark className="h-9 w-9" />
          </span>
        ) : null}
        <span className="inline-flex items-baseline gap-1.5">
          <span className={`font-[family-name:var(--font-menu)] text-[1.45rem] leading-none min-[380px]:text-[1.7rem] lg:text-4xl ${tone}`}>
            {name}
          </span>
          {mark ? (
            <span className={`text-[13px] leading-none font-semibold tracking-tight min-[380px]:text-base lg:text-lg ${markTone}`}>
              {mark}
            </span>
          ) : null}
        </span>
      </Link>
    );
  }
  const nameClass = plain
    ? "font-sans text-2xl font-semibold tracking-tight"
    : compact
      ? "font-[family-name:var(--font-menu)] text-3xl leading-none min-[420px]:text-4xl"
      : "font-[family-name:var(--font-menu)] text-4xl leading-none";
  return (
    <Link href={href} className="block min-w-0 leading-tight">
      <span className={`${nameClass} ${tone}`}>{name}</span>
      {mark ? <span className={`mt-1 block text-[11px] tracking-[0.14em] uppercase ${markTone}`}>{mark}</span> : null}
    </Link>
  );
}

export function PosterCurve({ className = "h-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 56" preserveAspectRatio="none" className={`-mt-px block w-full ${className}`} aria-hidden>
      <path fill="#0b1f44" d="M0 0H360V28C270 6 90 6 0 28Z" />
      <path fill="#2f6bff" d="M0 28C90 6 270 6 360 28V46C270 24 90 24 0 46Z" />
      <path fill="#f4f7ff" d="M0 46C90 24 270 24 360 46V56H0Z" />
    </svg>
  );
}

export function PosterBanner({
  kicker,
  title,
  text,
  extra,
  center = false,
}: {
  kicker?: React.ReactNode;
  title: string;
  text?: string;
  extra?: React.ReactNode;
  center?: boolean;
}) {
  return (
    <div className="w-full overflow-hidden rounded-[28px] bg-[#f4f7ff] shadow-[0_12px_32px_rgba(11,31,68,0.12)]">
      <div className={`flex flex-wrap gap-3 bg-[#0b1f44] px-6 pt-5 text-white ${center ? "flex-col items-center text-center" : "items-start justify-between"}`}>
        <div className="min-w-0">
          {kicker ? <div className="text-[11px] tracking-[0.18em] text-[#9eb6ff] uppercase">{kicker}</div> : null}
          <h1 className="mt-1 font-display text-3xl tracking-tight">{title}</h1>
        </div>
        {extra}
      </div>
      <PosterCurve className="h-9" />
      {text ? <p className={`px-6 pt-1 pb-5 text-sm leading-6 text-[#3d4d66] ${center ? "text-center" : ""}`}>{text}</p> : <div className="h-3" />}
    </div>
  );
}

export function PosterCardHead({ title, count }: { title: string; count?: number }) {
  return (
    <div className="-mx-5 -mt-5 mb-4">
      <div className="flex items-center justify-between bg-[#0b1f44] px-5 py-2.5 text-white">
        <h2 className="font-display text-xs tracking-[0.14em] uppercase">{title}</h2>
        {count !== undefined ? <p className="font-sans text-2xl leading-none font-semibold tabular-nums">{count}</p> : null}
      </div>
      <svg viewBox="0 0 360 32" preserveAspectRatio="none" className="block h-6 w-full" aria-hidden>
        <path fill="#0b1f44" d="M0 0H360V14C270 2 90 2 0 14Z" />
        <path fill="#2f6bff" d="M0 14C90 2 270 2 360 14V24C270 12 90 12 0 24Z" />
        <path fill="#f4f7ff" d="M0 24C90 12 270 12 360 24V32H0Z" />
      </svg>
    </div>
  );
}

const cardTone = {
  plain: "border-line bg-card",
  ink: "border-[#dddcd6] bg-[#f3f2ef]",
  green: "border-[#b7d7c6] bg-[#eef6f1]",
  sand: "border-[#ead7ae] bg-[#fbf6ea]",
  rose: "border-[#e7d0cc] bg-[#fbf4f2]",
  slate: "border-[#d9d9de] bg-[#f4f4f6]",
  clay: "border-[#efd0c2] bg-[#fbf3ee]",
  teal: "border-[#b9d5d8] bg-[#eef5f6]",
  menu: "border-[#e5e7eb] bg-[#f4f7ff]",
} as const;

export type CardTone = keyof typeof cardTone;

export function Card({
  children,
  className = "",
  tone = "plain",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: CardTone;
}) {
  return (
    <section className={`overflow-hidden rounded-xl border p-5 shadow-[0_1px_2px_rgba(11,31,68,0.04)] ${cardTone[tone]} ${className}`}>
      {children}
    </section>
  );
}

export function PageHeader({ title, text }: { title: string; text?: string; center?: boolean }) {
  return <ConsoleHeader title={title} text={text} />;
}

export const panelTitle = "font-sans text-sm font-semibold tracking-tight text-[#0b1f44]";

export function ConsoleHeader({
  kicker,
  title,
  text,
  extra,
}: {
  kicker?: React.ReactNode;
  title: string;
  text?: string;
  extra?: React.ReactNode;
}) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-4 border-b border-[#e6ebf4] pb-5">
      <div className="min-w-0">
        {kicker ? <div className="text-[11px] font-medium tracking-[0.16em] text-[#5b6b80] uppercase">{kicker}</div> : null}
        <h1 className="font-sans text-2xl font-semibold tracking-tight text-[#0b1f44]">{title}</h1>
        {text ? <p className="mt-1.5 max-w-2xl text-sm leading-6 text-[#5b6b80]">{text}</p> : null}
      </div>
      {extra ? <div className="flex flex-wrap items-center gap-2">{extra}</div> : null}
    </header>
  );
}

export function StatTile({
  label,
  value,
  hint,
  href,
}: {
  label: string;
  value: React.ReactNode;
  hint?: string;
  href?: string;
}) {
  const className = "block h-full rounded-xl border border-[#e6ebf4] bg-white px-4 py-4 shadow-[0_1px_2px_rgba(11,31,68,0.04)]";
  const body = (
    <>
      <p className="text-[11px] font-medium tracking-[0.14em] text-[#5b6b80] uppercase">{label}</p>
      <p className="mt-2 font-sans text-2xl font-semibold tracking-tight text-[#0b1f44] tabular-nums">{value}</p>
      {hint ? <p className="mt-1 text-xs leading-5 text-[#5b6b80]">{hint}</p> : null}
    </>
  );
  if (href) {
    return (
      <Link href={href} className={`${className} hover:border-[#c5d2ea]`}>
        {body}
      </Link>
    );
  }
  return <div className={className}>{body}</div>;
}

const control =
  "w-full rounded-lg border border-line bg-card px-3 py-2.5 text-[15px] text-ink outline-none focus:border-olive";

export function Field({
  label,
  name,
  type = "text",
  required,
  defaultValue,
  autoComplete,
  hint,
  min,
  max,
  autoFocus,
  value,
  onChange,
  error,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  defaultValue?: string;
  autoComplete?: string;
  hint?: string;
  min?: number;
  max?: number;
  autoFocus?: boolean;
  value?: string;
  onChange?: (value: string) => void;
  error?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm">{label}</span>
      {type === "password" ? (
        <SecretInput
          className={error ? "w-full rounded-lg border border-[#c62828] bg-card px-3 py-2 text-[15px] text-ink outline-none focus:border-olive" : control}
          name={name}
          required={required}
          defaultValue={value === undefined ? defaultValue : undefined}
          value={value}
          onChange={onChange ? (event) => onChange(event.target.value) : undefined}
          autoComplete={autoComplete}
          autoFocus={autoFocus}
          aria-invalid={error ? true : undefined}
        />
      ) : (
        <input
          className={error ? "w-full rounded-lg border border-[#c62828] bg-card px-3 py-2 text-[15px] text-ink outline-none focus:border-olive" : control}
          name={name}
          type={type}
          required={required}
          defaultValue={value === undefined ? defaultValue : undefined}
          value={value}
          onChange={onChange ? (event) => onChange(event.target.value) : undefined}
          autoComplete={autoComplete}
          min={min}
          max={max}
          autoFocus={autoFocus}
          aria-invalid={error ? true : undefined}
        />
      )}
      {error ? <span className="mt-1 block text-xs text-[#c62828]">{error}</span> : hint ? <span className="mt-1 block text-xs text-muted">{hint}</span> : null}
    </label>
  );
}

export function TextArea({
  label,
  name,
  defaultValue,
  hint,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  hint?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm">{label}</span>
      <textarea className={`${control} min-h-20`} name={name} defaultValue={defaultValue} maxLength={240} />
      {hint ? <span className="mt-1 block text-xs text-muted">{hint}</span> : null}
    </label>
  );
}

export const primaryButton =
  "inline-flex items-center justify-center rounded-full bg-[#2f6bff] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1f5bef] disabled:opacity-60";

export const quietButton =
  "inline-flex items-center justify-center rounded-full border border-[#2f6bff] bg-white px-3 py-1.5 text-sm font-medium text-[#0b1f44] hover:bg-[#f4f7ff] disabled:opacity-60";

export const dangerButton =
  "inline-flex items-center justify-center rounded-full border border-[#f0d0cc] bg-white px-3 py-1.5 text-sm font-medium text-nonveg disabled:opacity-60";

const statusStyle: Record<RestaurantStatus, string> = {
  pending: "bg-[#e8efff] text-[#0b1f44]",
  active: "bg-[#2f6bff] text-white",
  suspended: "bg-[#eef1f6] text-[#3d4d66]",
  expired: "bg-[#eef1f6] text-[#5b6b80]",
  rejected: "bg-[#fde8ec] text-[#9f1239]",
};

const statusLabel: Record<RestaurantStatus, string> = {
  pending: "Pending",
  active: "Active",
  suspended: "Suspended",
  expired: "Expired",
  rejected: "Rejected",
};

export function StatusPill({ status }: { status: RestaurantStatus }) {
  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${statusStyle[status]}`}>
      {statusLabel[status]}
    </span>
  );
}

export function DietTag({ diet }: { diet: "veg" | "nonveg" }) {
  const veg = diet === "veg";
  return (
    <span
      className={`inline-flex w-[4.75rem] shrink-0 items-center gap-1 text-[10px] font-semibold tracking-wide uppercase ${veg ? "text-veg" : "text-nonveg"}`}
    >
      <span
        className={`inline-flex h-3.5 w-3.5 items-center justify-center rounded-[2px] border ${veg ? "border-veg" : "border-nonveg"}`}
      >
        <span className={`h-1.5 w-1.5 rounded-full ${veg ? "bg-veg" : "bg-nonveg"}`} />
      </span>
      {veg ? "Veg" : "Non-veg"}
    </span>
  );
}

export function Notice({ tone, children }: { tone: "ok" | "warn" | "bad"; children: React.ReactNode }) {
  const toneClass =
    tone === "ok"
      ? "border border-[#c9ddd2] bg-[#f4f8f6] text-[#1f3d32]"
      : tone === "bad"
        ? "border border-[#e7d0cc] bg-[#fbf6f5] text-[#8a2e24]"
        : "border border-[#e6dcc4] bg-[#fbf8f2] text-[#6b5428]";
  return <p className={`rounded-lg px-3 py-2 text-sm ${toneClass}`}>{children}</p>;
}

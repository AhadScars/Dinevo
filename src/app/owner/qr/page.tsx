import Link from "next/link";
import { CopyButton } from "@/components/copy-button";
import { Card, ConsoleHeader, Notice, panelTitle, quietButton } from "@/components/ui";
import { getMenuQr } from "@/lib/db/repo";
import { formatDay, todayIST } from "@/lib/dates";
import { readEnv } from "@/lib/env";
import { requireOwnerPage } from "@/lib/guards";
import { ownerBlockMessage } from "@/lib/status";

export const metadata = { title: "QR" };

export default async function QrPage() {
  const restaurant = await requireOwnerPage();
  const env = readEnv();
  if (!env.ok) return null;
  const today = todayIST();
  const message = ownerBlockMessage(
    restaurant.status,
    restaurant.planStartsAt,
    restaurant.planEndsAt,
    today,
    formatDay,
  );
  const code = await getMenuQr(restaurant.id);
  const url = code ? `${env.appUrl}/m/${code.token}` : "";

  return (
    <div className="grid w-full gap-6">
      <ConsoleHeader
        title="Menu QR"
        text="Print it for every table."
        extra={
          code ? (
            <Link href="/owner/qr/print" className={`${quietButton} no-print`}>
              Print
            </Link>
          ) : null
        }
      />
      {message ? <Notice tone="warn">{message}</Notice> : null}
      {code ? (
        <Card className="w-full">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
            {/* QR image is generated for this restaurant only. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/owner/qr/${code.id}/png`}
              alt={`Menu QR for ${restaurant.name}`}
              width={180}
              height={180}
              className="h-[180px] w-[180px] shrink-0 rounded-lg border border-[#e6ebf4] bg-white p-2"
            />
            <div className="min-w-0">
              <h2 className={panelTitle}>{restaurant.name}</h2>
              <p className="mt-1 text-sm text-muted">{restaurant.address || restaurant.city}</p>
              <p className="mt-3 max-w-xl break-all font-mono text-xs text-[#5b6b80]">{url}</p>
              <div className="mt-4">
                <CopyButton value={url} />
              </div>
            </div>
          </div>
        </Card>
      ) : (
        <Card className="w-full">
          <p className="text-sm leading-6 text-muted">
            The QR is created when Scanora approves the restaurant. After that, print the same code as many times as you need.
          </p>
        </Card>
      )}
    </div>
  );
}

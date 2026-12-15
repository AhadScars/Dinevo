import Link from "next/link";
import { CopyButton } from "@/components/copy-button";
import { QrStand } from "@/components/qr-stand";
import { Card, ConsoleHeader, Notice, quietButton } from "@/components/ui";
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
      <div className="no-print">
        <ConsoleHeader
          title="Menu QR"
          text="Print it for every table."
          extra={
            code ? (
              <Link href="/owner/qr/print" className={quietButton}>
                Print
              </Link>
            ) : null
          }
        />
      </div>
      {message ? <div className="no-print"><Notice tone="warn">{message}</Notice></div> : null}
      {code ? (
        <div className="grid justify-items-center gap-4">
          <QrStand
            name={restaurant.name}
            address={restaurant.address}
            city={restaurant.city}
            qrSrc={`/owner/qr/${code.id}/png`}
            alt={`Menu QR for ${restaurant.name}`}
          />
          <div className="no-print w-full max-w-[440px]">
            <p className="break-all font-mono text-xs text-[#5b6b80]">{url}</p>
            <div className="mt-3">
              <CopyButton value={url} />
            </div>
          </div>
        </div>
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

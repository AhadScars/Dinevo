import Link from "next/link";
import { CopyButton } from "@/components/copy-button";
import { Card, Notice, PosterBanner, quietButton } from "@/components/ui";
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
    <div className="grid w-full gap-4">
      <PosterBanner
        center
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
        <Card tone="menu" className="w-full text-center">
          <h2 className="text-lg font-semibold text-[#7a1530]">{restaurant.name}</h2>
          <p className="mt-1 text-sm text-muted">{restaurant.address || restaurant.city}</p>
          {/* QR image is generated for this restaurant only. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/owner/qr/${code.id}/png`} alt={`Menu QR for ${restaurant.name}`} width={220} height={220} className="mx-auto mt-4" />
          <p className="mx-auto mt-3 max-w-xl break-all text-sm text-muted">{url}</p>
          <div className="mt-3 flex justify-center">
            <CopyButton value={url} />
          </div>
        </Card>
      ) : (
        <Card tone="menu" className="w-full text-center">
          <p className="text-sm leading-6 text-muted">
            The QR is created when a super admin approves the restaurant. After that, print the same code as many times as you need.
          </p>
        </Card>
      )}
    </div>
  );
}

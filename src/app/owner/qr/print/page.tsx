import Link from "next/link";
import { PrintButton } from "@/components/copy-button";
import { QrStand } from "@/components/qr-stand";
import { getMenuQr } from "@/lib/db/repo";
import { requireOwnerPage } from "@/lib/guards";

export const metadata = { title: "Menu" };

export default async function PrintQrPage() {
  const restaurant = await requireOwnerPage();
  const code = await getMenuQr(restaurant.id);

  return (
    <div>
      <div className="no-print mb-6 flex items-center justify-between gap-3">
        <Link href="/owner/qr" className="text-sm text-muted">
          Back
        </Link>
        <PrintButton />
      </div>
      {code ? (
        <QrStand
          name={restaurant.name}
          address={restaurant.address}
          city={restaurant.city}
          qrSrc={`/owner/qr/${code.id}/png`}
          alt={`Menu QR for ${restaurant.name}`}
        />
      ) : (
        <p className="mt-6 text-sm text-muted">The QR is created when the restaurant is approved.</p>
      )}
    </div>
  );
}

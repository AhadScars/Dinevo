import Link from "next/link";
import { notFound } from "next/navigation";
import { PrintButton } from "@/components/copy-button";
import { QrStand } from "@/components/qr-stand";
import { getMenuQr, getRestaurant } from "@/lib/db/repo";
import { requireAdminPage } from "@/lib/guards";

export const metadata = { title: "Menu" };

export default async function AdminPrintQrPage(props: { params: Promise<{ id: string }> }) {
  await requireAdminPage();
  const { id } = await props.params;
  const restaurant = await getRestaurant(id);
  if (!restaurant) notFound();
  const code = await getMenuQr(restaurant.id);

  return (
    <div>
      <div className="no-print mb-6 flex items-center justify-between gap-3">
        <Link href={`/admin/restaurants/${restaurant.id}`} className="text-sm text-muted">
          Back
        </Link>
        <PrintButton />
      </div>
      {code ? (
        <QrStand
          name={restaurant.name}
          address={restaurant.address}
          city={restaurant.city}
          qrSrc={`/admin/restaurants/${restaurant.id}/qr`}
          alt={`Menu QR for ${restaurant.name}`}
        />
      ) : (
        <p className="mt-6 text-sm text-muted">The QR is created when this restaurant is approved.</p>
      )}
    </div>
  );
}

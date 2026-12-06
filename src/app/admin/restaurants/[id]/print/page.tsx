import Link from "next/link";
import { notFound } from "next/navigation";
import { PrintButton } from "@/components/copy-button";
import { getMenuQr, getRestaurant } from "@/lib/db/repo";
import { requireAdminPage } from "@/lib/guards";

export const metadata = { title: "Print QR" };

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
        <article className="mx-auto max-w-sm break-inside-avoid rounded-lg border border-line bg-card p-6 text-center">
          <p className="font-sans text-2xl font-semibold">{restaurant.name}</p>
          <p className="mt-2 text-sm text-muted">{restaurant.address || restaurant.city}</p>
          {restaurant.gstNumber ? <p className="mt-1 text-sm text-muted">GSTIN {restaurant.gstNumber}</p> : null}
          <p className="mt-1 text-sm text-muted">{restaurant.phone}</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`/admin/restaurants/${restaurant.id}/qr`}
            alt={`Menu QR for ${restaurant.name}`}
            width={280}
            height={280}
            className="mx-auto mt-4"
          />
          <p className="mt-3 text-sm text-muted">Scan to open the menu</p>
        </article>
      ) : (
        <p className="mt-6 text-sm text-muted">The QR is created when this restaurant is approved.</p>
      )}
    </div>
  );
}

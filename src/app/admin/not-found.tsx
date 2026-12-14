import Link from "next/link";

export default function AdminNotFound() {
  return (
    <div className="max-w-xl">
      <p className="text-xs tracking-[0.18em] text-[#5b6b80] uppercase">404</p>
      <h1 className="mt-3 font-display text-3xl tracking-tight text-[#0b1f44]">That restaurant is not here.</h1>
      <p className="mt-3 text-sm leading-6 text-[#3d4d66]">Check the link, or go back to the restaurant list.</p>
      <Link href="/admin/restaurants" className="mt-6 inline-flex rounded-full bg-[#2f6bff] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1f5bef]">
        Restaurants
      </Link>
    </div>
  );
}

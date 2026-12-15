"use client";

import { useState } from "react";
import Link from "next/link";

type Row = { id: string; name: string; image: string | null; shown: number };

export function OwnerCategoryTable({ rows }: { rows: Row[] }) {
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();
  const visible = needle ? rows.filter((row) => row.name.toLowerCase().includes(needle)) : rows;

  return (
    <section className="overflow-hidden rounded-xl border border-[#e6ebf4] bg-white shadow-[0_1px_2px_rgba(11,31,68,0.04)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e6ebf4] px-4 py-3">
        <h2 className="font-sans text-sm font-semibold text-[#0b1f44]">Categories</h2>
        <div className="flex flex-wrap items-center gap-2">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search"
            aria-label="Search categories"
            className="h-9 w-40 rounded-lg border border-[#e6ebf4] px-3 text-sm text-[#0b1f44] outline-none focus:border-[#2f6bff]"
          />
          <Link href="/owner/menu" className="inline-flex h-9 items-center rounded-lg border border-[#e6ebf4] bg-white px-3 text-sm font-medium text-[#0b1f44] hover:border-[#c5d2ea]">
            Edit menu
          </Link>
          <Link href="/owner/categories" className="inline-flex h-9 items-center rounded-lg bg-[#2f6bff] px-3 text-sm font-semibold text-white hover:bg-[#1f5bef]">
            Add category
          </Link>
        </div>
      </div>
      {visible.length === 0 ? (
        <p className="px-4 py-6 text-sm text-[#5b6b80]">{rows.length === 0 ? "No categories yet. Add one, then add dishes under it." : "No categories match that search."}</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead>
              <tr className="border-b border-[#e6ebf4] text-[11px] tracking-[0.12em] text-[#5b6b80] uppercase">
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">On the menu</th>
                <th className="px-4 py-3 font-medium"> </th>
              </tr>
            </thead>
            <tbody>
              {visible.map((row) => (
                <tr key={row.id} className="border-b border-[#eef2f7] last:border-0">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      {row.image?.startsWith("/categories/") ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={row.image} alt="" className="h-9 w-9 rounded-lg object-cover" />
                      ) : (
                        <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#f4f6fb] text-xs font-semibold text-[#0b1f44]">
                          {row.name.slice(0, 1)}
                        </span>
                      )}
                      <div>
                        <p className="font-medium text-[#0b1f44]">{row.name}</p>
                        <p className="text-xs text-[#5b6b80]">{row.shown} on the menu</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-[#3d4d66]">{row.shown}</td>
                  <td className="px-4 py-3 text-right">
                    <Link href="/owner/menu" className="text-sm font-medium text-[#2f6bff] hover:underline">
                      Edit
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

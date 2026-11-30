"use client";

import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import type { Product } from "@/lib/data";
import { ProductCard } from "./cards";
import { EmptyAlert } from "./common";

// Price filter labels come from the source theme; bounds are in VND.
const PRICE_RANGES: Record<string, [number, number]> = {
  "Giá dưới 200.000đ": [0, 200_000],
  "200.000đ - 700.000đ": [200_000, 700_000],
  "700.000đ - 1tr đ": [700_000, 1_000_000],
  "1tr đ - 3tr đ": [1_000_000, 3_000_000],
  "3tr đ - 5tr đ": [3_000_000, 5_000_000],
  "Giá trên 5tr đ": [5_000_000, Infinity],
};

const SORTS: [string, (a: Product, b: Product) => number][] = [
  ["Tên A-Z", (a, b) => a.title.localeCompare(b.title, "vi")],
  ["Tên Z-A", (a, b) => b.title.localeCompare(a.title, "vi")],
  ["Hàng mới", () => 0],
  ["Giá tăng dần", (a, b) => a.price - b.price],
  ["Giá giảm dần", (a, b) => b.price - a.price],
];

type Filter = { title: string; options: string[] };

export function CollectionView({ products, filters }: { products: Product[]; filters: Filter[] }) {
  const [prices, setPrices] = useState<string[]>([]);
  const [sort, setSort] = useState(2);
  const [open, setOpen] = useState(false);

  const shown = products
    .filter((p) => !prices.length || prices.some((r) => p.price >= PRICE_RANGES[r][0] && p.price < PRICE_RANGES[r][1]))
    .toSorted(SORTS[sort][1]);
  const toggle = (r: string) => setPrices((x) => (x.includes(r) ? x.filter((y) => y !== r) : [...x, r]));

  return (
    <div className="grid gap-4 lg:grid-cols-4">
      <aside className={`${open ? "block" : "hidden"} lg:block`}>
        <div className="mb-2 flex items-center gap-2 border-b border-black/10 pb-2 font-medium uppercase"><SlidersHorizontal className="size-4" />Bộ lọc tìm kiếm</div>
        {filters.map((f) => (
          <div key={f.title} className="border-b border-black/10 py-3">
            <div className="mb-2 text-sm font-bold uppercase">{f.title}</div>
            {f.options.map((o) => {
              const isPrice = o in PRICE_RANGES;
              return (
                <label key={o} className="flex items-center gap-2 py-1 text-sm">
                  <input type="checkbox" className="size-4 accent-gold" checked={isPrice ? prices.includes(o) : undefined} onChange={isPrice ? () => toggle(o) : undefined} />
                  {o}
                </label>
              );
            })}
          </div>
        ))}
      </aside>
      <div className="lg:col-span-3">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded bg-[#f5f5f5] px-2 py-2 text-xs">
          <button className="rounded border px-2 py-1 lg:hidden" onClick={() => setOpen((x) => !x)}>Bộ lọc</button>
          <span>Hiển thị {shown.length ? 1 : 0} - {shown.length} trên {shown.length} sản phẩm</span>
          <div className="flex flex-wrap gap-x-2">
            {SORTS.map(([label], i) => (
              <button key={label} onClick={() => setSort(i)} className={i === sort ? "font-bold text-gold" : ""}>{label}</button>
            ))}
          </div>
        </div>
        {shown.length ? (
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
            {shown.map((p) => <ProductCard key={p.handle} p={p} />)}
          </div>
        ) : (
          <EmptyAlert>Sản phẩm đang được cập nhật.</EmptyAlert>
        )}
      </div>
    </div>
  );
}

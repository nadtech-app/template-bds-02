"use client";

import Link from "next/link";
import { useState } from "react";
import { Gift, Heart, Minus, Plus, Store } from "lucide-react";
import { formatPrice, site, type Product } from "@/lib/data";
import { FacebookIcon } from "./footer";

export function ProductView({ p }: { p: Product }) {
  const [img, setImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState(0);
  const tabs = [{ title: "Thông tin sản phẩm", html: p.descriptionHtml }, ...site.productTabs];

  return (
    <>
      <div className="mb-3 grid gap-4 lg:grid-cols-2">
        <div>
          <div className="relative overflow-hidden rounded-lg border border-black/10">
            <img src={p.images[img] ?? site.assets.noImage} alt={p.title} className="aspect-square w-full object-contain" />
            <button aria-label="Yêu thích" className="absolute top-3 right-3 grid size-9 place-items-center rounded-full bg-white shadow"><Heart className="size-4" /></button>
          </div>
          <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto">
            {p.images.map((src, i) => (
              <button key={src} onClick={() => setImg(i)} className={`w-1/5 shrink-0 overflow-hidden rounded-lg border-2 ${i === img ? "border-gold" : "border-transparent"}`}>
                <img src={src} alt="" className="aspect-square w-full object-cover" />
              </button>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2 text-sm">
            Chia sẻ:
            <a href={site.contact.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="grid size-7 place-items-center rounded bg-[#1877f2] text-white"><FacebookIcon className="size-4" /></a>
          </div>
        </div>

        <div>
          <h1 className="mb-2 text-xl font-bold md:text-2xl">{p.title}</h1>
          <div className="mb-3 flex flex-wrap gap-x-4 gap-y-1 border-b border-black/10 pb-2 text-sm">
            <span>SKU: <i>{p.sku || "Đang cập nhật"}</i></span>
            <span>Thương hiệu: <strong className="text-orange">{p.brand}</strong></span>
            <span>0 đánh giá</span>
          </div>
          <div className="mb-3 flex items-baseline gap-3">
            <span className="text-3xl font-bold text-price">{formatPrice(p.price)}</span>
            {p.compareAtPrice && <span className="text-black/50 line-through">{formatPrice(p.compareAtPrice)}</span>}
          </div>
          <div className="mb-4 flex items-center gap-2">
            <span className="shrink-0 font-bold">Mã giảm giá:</span>
            <div className="no-scrollbar flex gap-1.5 overflow-x-auto">
              {site.coupons.map((c) => <span key={c} className="shrink-0 rounded bg-orange px-2 py-1 text-xs font-bold text-white">{c}</span>)}
            </div>
          </div>

          <div className="mb-3 rounded-lg bg-[#f5f5f5] p-4">
            <div className="mb-4 flex items-center gap-3">
              <span className="font-semibold">Số lượng:</span>
              <div className="flex items-center rounded border border-black/10 bg-white">
                <button aria-label="Giảm" className="p-2" onClick={() => setQty((q) => Math.max(1, q - 1))}><Minus className="size-4" /></button>
                <input aria-label="Số lượng" value={qty} onChange={(e) => setQty(Math.max(1, +e.target.value || 1))} className="w-12 text-center" />
                <button aria-label="Tăng" className="p-2" onClick={() => setQty((q) => q + 1)}><Plus className="size-4" /></button>
              </div>
            </div>
            {p.available ? (
              <div className="flex flex-col gap-3 sm:flex-row">
                <button className="flex flex-1 flex-col items-center rounded bg-orange py-2 text-white">
                  <span className="font-bold uppercase">Mua ngay</span>
                  <span className="text-xs">(Giao tận nơi hoặc nhận tại cửa hàng)</span>
                </button>
                <button className="rounded border border-orange px-6 py-2 font-medium text-orange">Thêm vào giỏ</button>
              </div>
            ) : (
              <button disabled className="w-full rounded bg-black/30 py-3 font-bold text-white uppercase">Hết hàng</button>
            )}
          </div>

          <Link href="/he-thong-cua-hang" className="mb-3 flex items-center justify-center gap-2 rounded-lg bg-[#fff5e6] py-2 text-sm text-orange">
            <Store className="size-4" />Tìm cửa hàng gần nhất
          </Link>
          <div className="rounded-lg border border-black/10 bg-[#f8f9fa] p-3">
            <div className="mb-2 flex items-center gap-2 font-bold"><Gift className="size-5" />Quà tặng</div>
            <p className="mb-2 text-sm">Mua sắm ngay để nhận những phần quà hấp dẫn!</p>
            <div className="h-2 rounded-full bg-black/10" />
          </div>
        </div>
      </div>

      <div className="mt-3 rounded-lg bg-[#f5f5f5] p-2 lg:p-3">
        <div className="mb-3 grid grid-cols-3 gap-2">
          {tabs.map((t, i) => (
            <button key={t.title} onClick={() => setTab(i)} className={`rounded border px-2 py-2 text-sm font-medium ${i === tab ? "border-orange bg-orange/10 text-orange" : "border-white bg-white"}`}>
              {t.title}
            </button>
          ))}
        </div>
        <div className="rte bg-white/0 px-1" dangerouslySetInnerHTML={{ __html: tabs[tab].html }} />
      </div>
    </>
  );
}

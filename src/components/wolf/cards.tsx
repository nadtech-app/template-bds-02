import Link from "next/link";
import { ArrowRight, ArrowUpRight, Ban, CalendarDays, ShoppingCart } from "lucide-react";
import { dealProducts, discount, formatPrice, site, type Article, type Product, type Project } from "@/lib/data";

export function ProductCard({ p, deal = false }: { p: Product; deal?: boolean }) {
  const off = discount(p);
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-md border border-black/10 bg-white">
      <Link href={`/${p.handle}`} className="relative block aspect-square bg-white p-2">
        <img src={p.images[0] ?? site.assets.noImage} alt={p.title} className="size-full object-contain" loading="lazy" />
        {off > 0 && <span className="absolute top-2 left-2 rounded-full bg-sale px-2 py-0.5 text-[11px] font-bold text-white">- {off}%</span>}
      </Link>
      <div className="flex flex-1 flex-col p-2">
        <h3 className="mb-1 line-clamp-2 text-[13px] font-medium"><Link href={`/${p.handle}`}>{p.title}</Link></h3>
        <div className="mb-1 text-xs text-black/60"><span className="text-yellow-500">0.0 ★</span> (0 Đánh giá)</div>
        <div className="mb-2 flex flex-wrap items-baseline gap-x-1.5">
          <span className="text-[15px] font-bold text-price">{formatPrice(p.price)}</span>
          {p.compareAtPrice && <span className="text-xs text-black/50 line-through">{formatPrice(p.compareAtPrice)}</span>}
        </div>
        {deal && (
          <div className="mb-3">
            <span className="flex items-center gap-1 text-[11px]"><img src={site.assets.flashSale} alt="" className="size-3.5" />Vừa mở bán</span>
            <div className="mt-1 h-2 overflow-hidden rounded-full bg-red-100"><div className="h-full w-[5%] bg-sale" /></div>
          </div>
        )}
        <button
          disabled={!p.available}
          className="mt-auto flex w-full items-center justify-center gap-1 rounded border border-orange py-1.5 text-[13px] font-medium text-orange transition hover:bg-orange hover:text-white disabled:pointer-events-none"
        >
          {p.available ? <><ShoppingCart className="size-4" />Thêm vào giỏ</> : <><Ban className="size-4" />Hết hàng</>}
        </button>
      </div>
    </div>
  );
}

export function DealBlock() {
  const items = dealProducts();
  return (
    <div className="mb-4 rounded-md bg-sale p-2 sm:p-3">
      <Link href="/san-pham-khuyen-mai" className="mb-3 block rounded-md bg-white/0 p-2 text-center text-xl font-extrabold text-white sm:text-2xl">
        <span className="block rounded-md bg-[#b0000c] py-1">Deal Online - Rẻ chấn động</span>
      </Link>
      <div className="no-scrollbar flex snap-x gap-2 overflow-x-auto">
        {items.map((p) => (
          <div key={p.handle} className="w-[46%] shrink-0 snap-start sm:w-[31%] lg:w-[calc(20%-0.4rem)]"><ProductCard p={p} deal /></div>
        ))}
      </div>
      <Link href="/san-pham-khuyen-mai" className="mx-auto mt-3 block w-40 rounded bg-yellow-400 py-2 text-center font-semibold text-white">
        Xem tất cả
      </Link>
    </div>
  );
}

export function BlogCard({ a }: { a: Article }) {
  return (
    <div>
      <Link href={`/${a.handle}`} className="block overflow-hidden">
        <img src={a.image} alt={a.title} className="aspect-[4/3] w-full object-cover transition duration-500 hover:scale-105" loading="lazy" />
      </Link>
      <div className="mt-2">
        <h3 className="mb-1 line-clamp-2 text-[17px] font-bold leading-snug"><Link href={`/${a.handle}`} className="hover:text-gold">{a.title}</Link></h3>
        <p className="mb-2 line-clamp-3 text-sm text-black/70">{a.excerpt}</p>
        <div className="flex items-center gap-1 text-xs text-black/50"><CalendarDays className="size-3.5" />{a.date}</div>
      </div>
    </div>
  );
}

export function ServiceCard({ a }: { a: Article }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm">
      <Link href={`/${a.handle}`} className="block overflow-hidden">
        <img src={a.image} alt={a.title} className="aspect-[4/3] w-full object-cover transition duration-500 hover:scale-105" loading="lazy" />
      </Link>
      <div className="p-3">
        <h3 className="mb-2 line-clamp-2 font-bold"><Link href={`/${a.handle}`} className="hover:text-gold">{a.title}</Link></h3>
        <p className="mb-2 line-clamp-3 text-sm text-black/70">{a.excerpt}</p>
        <Link href={`/${a.handle}`} className="flex items-center justify-center gap-2 text-sm font-medium">Xem thêm <ArrowRight className="size-4" /></Link>
      </div>
    </div>
  );
}

export function ProjectTile({ p }: { p: Project }) {
  return (
    <div className="group relative overflow-hidden">
      <img src={p.image} alt={p.title} className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
      <Link href={`/${p.handle}`} aria-label={p.title} className="absolute top-4 right-4 grid size-11 place-items-center rounded-full bg-gold/80 text-white">
        <ArrowUpRight className="size-5" />
      </Link>
      <div className="absolute inset-x-0 bottom-0 p-4 text-center text-white">
        <h5 className="font-bold"><Link href={`/${p.handle}`}>{p.title}</Link></h5>
        <div className="mx-auto my-2 h-px w-0 bg-white transition-all group-hover:w-16" />
        <p className="hidden text-sm group-hover:block">{p.excerpt}</p>
      </div>
    </div>
  );
}

export function ProjectCard({ p }: { p: Project }) {
  return (
    <div className="mb-3">
      <Link href={`/${p.handle}`} className="block overflow-hidden rounded-2xl">
        <img src={p.image} alt={p.title} className="aspect-[4/3] w-full object-cover transition duration-500 hover:scale-105" loading="lazy" />
      </Link>
      <div className="mt-2">
        <div className="line-clamp-2 text-[15px] font-semibold"><Link href={`/${p.handle}`}>{p.title}</Link></div>
        <div className="mt-1 text-sm text-black/50">{p.category.title}</div>
      </div>
    </div>
  );
}

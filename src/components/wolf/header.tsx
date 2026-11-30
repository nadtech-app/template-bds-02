"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Heart, Menu, Search, ShoppingCart, User, X } from "lucide-react";
import { site, type NavItem } from "@/lib/data";

const nav = site.nav as NavItem[];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="absolute inset-x-0 top-0 z-50 border-b border-white/10 py-3 text-white">
      <div className="mx-auto flex max-w-[1320px] items-center gap-2 px-3">
        <button className="p-2 lg:hidden" aria-label="Mở menu" onClick={() => setOpen(true)}>
          <Menu className="size-6" />
        </button>
        <Link href="/" className="shrink-0 lg:w-1/6">
          <img src={site.logo} alt={site.name} className="h-6 w-auto sm:h-8" />
        </Link>

        <nav
          className={`fixed inset-y-0 left-0 z-50 w-80 max-w-[85vw] overflow-y-auto bg-white p-4 text-ink transition-transform lg:static lg:w-auto lg:flex-1 lg:translate-x-0 lg:overflow-visible lg:bg-transparent lg:p-0 lg:text-white ${open ? "translate-x-0" : "-translate-x-full"}`}
        >
          <div className="mb-4 flex justify-end lg:hidden">
            <button aria-label="Đóng menu" onClick={() => setOpen(false)}>
              <X className="size-6" />
            </button>
          </div>
          <ul className="flex flex-col gap-1 lg:flex-row lg:justify-center lg:gap-6">
            {nav.map((item) => (
              <li key={item.title} className="group relative">
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-1 py-2 text-[15px] font-semibold whitespace-nowrap hover:text-gold"
                >
                  {item.title}
                  {item.children.length > 0 && <ChevronDown className="size-4" />}
                </Link>
                {item.children.length > 0 && (
                  <ul className="pl-4 lg:absolute lg:top-full lg:left-0 lg:hidden lg:min-w-56 lg:rounded-md lg:bg-white lg:p-2 lg:text-ink lg:shadow-lg lg:group-hover:block">
                    {item.children.map((c) => (
                      <li key={c.title} className="group/sub relative">
                        <Link
                          href={c.href}
                          onClick={() => setOpen(false)}
                          className="flex items-center justify-between rounded px-2 py-1.5 text-sm hover:text-gold"
                        >
                          {c.title}
                          {c.children.length > 0 && <ChevronDown className="size-3.5 lg:-rotate-90" />}
                        </Link>
                        {c.children.length > 0 && (
                          <ul className="pl-4 lg:absolute lg:top-0 lg:left-full lg:hidden lg:min-w-48 lg:rounded-md lg:bg-white lg:p-2 lg:shadow-lg lg:group-hover/sub:block">
                            {c.children.map((g) => (
                              <li key={g.title}>
                                <Link href={g.href} onClick={() => setOpen(false)} className="block rounded px-2 py-1.5 text-sm hover:text-gold">
                                  {g.title}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
        {open && <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setOpen(false)} />}

        <div className="ml-auto flex items-center sm:gap-2 lg:ml-0 lg:w-1/6 lg:justify-end [&>*]:p-1.5 sm:[&>*]:p-2">
          <button className="p-2" aria-label="Tìm kiếm"><Search className="size-5" /></button>
          <button className="p-2" aria-label="Tài khoản"><User className="size-5" /></button>
          <Link href="/san-pham-yeu-thich" className="relative p-2" aria-label="Sản phẩm yêu thích">
            <Heart className="size-5" />
            <span className="absolute top-0 right-0 grid size-4 place-items-center rounded-full bg-green-700 text-[10px] font-bold">0</span>
          </Link>
          <button className="relative p-2" aria-label="Giỏ hàng">
            <ShoppingCart className="size-5" />
            <span className="absolute top-0 right-0 grid size-4 place-items-center rounded-full bg-yellow-400 text-[10px] font-bold text-ink">0</span>
          </button>
        </div>
      </div>
    </header>
  );
}

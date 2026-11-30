"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { site } from "@/lib/data";

const slides = site.home.slides;

export function HeroSlider() {
  const [i, setI] = useState(0);
  const go = (d: number) => setI((x) => (x + d + slides.length) % slides.length);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="relative mb-4 h-svh min-h-[560px] overflow-hidden bg-black">
      {slides.map((s, n) => (
        <Link
          key={s.image}
          href={s.href}
          aria-hidden={n !== i}
          tabIndex={n === i ? 0 : -1}
          className={`absolute inset-0 transition-opacity duration-1000 ${n === i ? "opacity-100" : "pointer-events-none opacity-0"}`}
        >
          <img src={s.image} alt={s.title} className="size-full object-cover" />
          <div className="absolute inset-0 bg-black/20" />
          <div className="absolute top-1/2 left-0 w-full -translate-y-1/2">
            <div className="mx-auto max-w-[1320px] px-3 text-white sm:px-[100px]">
              <div className="max-w-[720px]">
                <div className="mb-3 text-sm font-semibold sm:text-base">{s.small}</div>
                <div className="mb-4 text-3xl leading-tight font-extrabold sm:text-5xl lg:text-[56px]">{s.title}</div>
                <div className="mb-6 max-w-[560px] text-base sm:text-lg">{s.content}</div>
                <span className="inline-block rounded-md bg-gold px-12 py-2 font-semibold">{s.button}</span>
              </div>
            </div>
          </div>
        </Link>
      ))}
      <button onClick={() => go(-1)} aria-label="Slide trước" className="absolute top-1/2 left-4 hidden -translate-y-1/2 text-white sm:block"><ChevronLeft className="size-8" /></button>
      <button onClick={() => go(1)} aria-label="Slide sau" className="absolute top-1/2 right-4 hidden -translate-y-1/2 text-white sm:block"><ChevronRight className="size-8" /></button>
      <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2">
        {slides.map((s, n) => (
          <button key={s.image} onClick={() => setI(n)} aria-label={`Slide ${n + 1}`} className={`h-2 rounded-full bg-white transition-all ${n === i ? "w-6" : "w-2 opacity-50"}`} />
        ))}
      </div>
    </div>
  );
}

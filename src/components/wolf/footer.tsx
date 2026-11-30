import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { site } from "@/lib/data";

const c = site.contact;

export function FacebookIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="mt-4 bg-night pt-12 pb-6 text-white">
      <div className="mx-auto max-w-[1320px] px-3">
        <div className="mb-6 flex flex-col items-center justify-between gap-4 border-b border-white/10 pb-8 md:flex-row sm:mb-10 sm:pb-10">
          <Link href="/"><img src={site.logo} alt={site.name} className="h-9 w-auto" /></Link>
          <div className="flex items-center gap-3">
            <p className="text-lg font-bold">Kết nối với {site.name}</p>
            <a href={c.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="grid size-10 place-items-center rounded-full bg-white text-night">
              <FacebookIcon />
            </a>
            <a href={c.zalo} target="_blank" rel="noopener noreferrer" aria-label="Zalo" className="grid size-10 place-items-center rounded-full bg-white text-[11px] font-extrabold text-[#0068ff]">
              Zalo
            </a>
          </div>
        </div>

        <div className="grid gap-8 pb-4 sm:grid-cols-3 lg:grid-cols-4">
          <div className="sm:col-span-3 lg:col-span-1">
            <p className="mb-3 text-lg font-bold">{site.name}</p>
            <a href={`mailto:${c.email}`} className="mb-2 flex items-center gap-2 text-sm hover:text-sage"><Mail className="size-4" />{c.email}</a>
            <a href={`tel:${c.phone}`} className="mb-2 flex items-center gap-2 text-sm hover:text-sage"><Phone className="size-4" />{c.phoneDisplay}</a>
          </div>
          {site.footer.columns.map((col) => (
            <div key={col.title}>
              <p className="mb-3 text-lg font-bold">{col.title}</p>
              <ul>
                {col.links.map((l) => (
                  <li key={l.title} className="mb-2 text-sm"><Link href={l.href} className="hover:text-sage">{l.title}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-4 border-t border-white/10 pt-6 text-center text-sm">
          <p>{site.footer.copyright}</p>
          <p className="mt-3 text-white/70"><a href="https://nadtech.app/">Design &amp; development by NAD</a> · <a href="https://maps.app.goo.gl/nGjwQy53cUoebNkU9">Google Maps</a></p>
        </div>
      </div>
    </footer>
  );
}

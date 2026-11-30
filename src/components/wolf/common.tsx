import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { site } from "@/lib/data";

export const Container = ({ className = "", children }: { className?: string; children: React.ReactNode }) => (
  <div className={`mx-auto w-full max-w-[1320px] px-3 ${className}`}>{children}</div>
);

type Crumb = { title: string; href?: string };

export function PageBanner({ title, crumbs }: { title: string; crumbs: Crumb[] }) {
  return (
    <div
      className="border-y border-line bg-cover bg-fixed bg-no-repeat pt-[120px] pb-[50px] text-center text-white md:pt-[150px] md:pb-[80px] xl:pt-[200px] xl:pb-[110px]"
      style={{ backgroundImage: `url(${site.assets.breadcrumb})` }}
    >
      <Container>
        <h1 className="mb-2 text-2xl font-bold md:text-[32px]">{title}</h1>
        <ul className="flex flex-wrap justify-center gap-x-2 text-sm font-medium">
          <li><Link href="/">Trang chủ</Link></li>
          {crumbs.map((c) => (
            <li key={c.title} className="before:mr-2 before:content-['/']">
              {c.href ? <Link href={c.href}>{c.title}</Link> : c.title}
            </li>
          ))}
        </ul>
      </Container>
    </div>
  );
}

// `title` is source HTML whose <span> marks the gold accent.
export function SectionTitle({ small, title, as: Tag = "h2", dark = false }: { small?: string; title: string; as?: "h1" | "h2"; dark?: boolean }) {
  return (
    <>
      {small && <span className="mb-2 block text-[15px] font-bold text-gold uppercase xl:text-[17px]">{small}</span>}
      <Tag
        className={`mb-3 text-[30px] leading-[1.3] font-extrabold xl:text-[40px] [&_span]:text-gold ${dark ? "text-white" : "text-ink"}`}
        dangerouslySetInnerHTML={{ __html: title }}
      />
    </>
  );
}

export function GoldButton({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link href={href} className={`inline-flex items-center justify-center gap-2 rounded-md border border-gold bg-gold px-5 py-2 font-semibold text-white transition hover:bg-white hover:text-gold ${className}`}>
      {children} <ArrowRight className="size-4" />
    </Link>
  );
}

export function ContactCta() {
  const c = site.home.contact;
  return (
    <section className="bg-repeat py-12" style={{ backgroundImage: `url(${site.assets.contactBg})` }}>
      <Container className="text-center">
        <div className="mb-3 text-[30px] font-extrabold xl:text-[40px]">{c.title}</div>
        <div className="mb-12">{c.content.map((l) => <p key={l}>{l}</p>)}</div>
        <div className="flex flex-col justify-center gap-6 sm:flex-row">
          {c.buttons.map((b, i) => (
            <Link
              key={b.href}
              href={b.href}
              className={`inline-flex items-center justify-center gap-2 rounded-md border px-8 py-3 font-semibold transition ${i === 0 ? "border-gold bg-gold text-white hover:bg-white hover:text-gold" : "border-ink bg-white text-ink hover:bg-ink hover:text-white"}`}
            >
              {b.text} <ArrowRight className="size-4" />
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

export const Html = ({ html, className = "" }: { html: string; className?: string }) => (
  <div className={`rte ${className}`} dangerouslySetInnerHTML={{ __html: html }} />
);

export const EmptyAlert = ({ children }: { children: React.ReactNode }) => (
  <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-red-800">{children}</div>
);

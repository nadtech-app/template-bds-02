import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  allPaths, getArticles, getProducts, getProjects, newsArticles, resolvePath, site,
  type Article, type Blog, type Collection, type Page, type Product, type Project, type ProjectCollection,
} from "@/lib/data";
import { Container, ContactCta, EmptyAlert, Html, PageBanner } from "@/components/wolf/common";
import { BlogCard, DealBlock, ProductCard, ProjectCard, ServiceCard } from "@/components/wolf/cards";
import { CollectionView } from "@/components/wolf/collection-view";
import { ProductView } from "@/components/wolf/product-view";

export const dynamicParams = false;

export function generateStaticParams() {
  return allPaths().map((p) => ({ slug: p.split("/") }));
}

type Props = { params: Promise<{ slug: string[] }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = resolvePath((await params).slug.join("/"));
  return r ? { title: r.item.title } : {};
}

export default async function CatchAll({ params }: Props) {
  const r = resolvePath((await params).slug.join("/"));
  if (!r) notFound();
  switch (r.kind) {
    case "product": return <ProductPage p={r.item} />;
    case "project": return <ProjectPage p={r.item} />;
    case "article": return <ArticlePage a={r.item} />;
    case "collection": return <CollectionPage c={r.item} />;
    case "projectCollection": return <ProjectCollectionPage c={r.item} />;
    case "blog": return <BlogPage b={r.item} />;
    case "page": return <GenericPage p={r.item} />;
  }
}

const NewsRow = ({ title }: { title: string }) => (
  <div className="mt-6">
    <div className="mb-3 flex items-center justify-between">
      <h3 className="text-2xl font-bold"><Link href="/tin-tuc">{title}</Link></h3>
      <Link href="/tin-tuc" className="text-sm text-orange">Xem tất cả</Link>
    </div>
    <div className="no-scrollbar flex snap-x gap-3 overflow-x-auto md:grid md:grid-cols-4">
      {newsArticles().slice(0, 4).map((a) => <div key={a.handle} className="w-[70%] shrink-0 snap-start md:w-auto"><BlogCard a={a} /></div>)}
    </div>
  </div>
);

function CollectionPage({ c }: { c: Collection }) {
  return (
    <>
      <PageBanner title={c.title} crumbs={[{ title: c.title }]} />
      <Container className="mt-4 mb-6">
        <DealBlock />
        {c.subcollections.length > 0 && (
          <div className="mt-3 mb-6">
            <h4 className="mb-2 border-b border-black/10 pb-2 text-xl font-bold">{c.groupTitle || c.title}</h4>
            <div className="no-scrollbar flex gap-2 overflow-x-auto md:grid md:grid-cols-5">
              {c.subcollections.map((s) => (
                <Link key={s.handle} href={`/${s.handle}`} className="flex shrink-0 flex-col items-center gap-2 rounded-md border border-black/10 p-2 text-sm md:flex-row">
                  <img src={site.assets.noImage} alt="" className="size-10 object-cover" />{s.title}
                </Link>
              ))}
            </div>
          </div>
        )}
        <CollectionView products={getProducts(c.products)} filters={c.filters} />
        <NewsRow title="Tin tức sản phẩm" />
      </Container>
    </>
  );
}

function ProductPage({ p }: { p: Product }) {
  const related = getProducts().filter((x) => x.collection.handle === p.collection.handle && x.handle !== p.handle);
  return (
    <>
      <PageBanner title={p.title} crumbs={[{ title: p.collection.title, href: `/${p.collection.handle}` }, { title: p.title }]} />
      <Container className="mt-4 mb-6">
        <ProductView p={p} />
        {related.length > 0 && (
          <div className="mt-6">
            <h3 className="mb-2 text-2xl font-bold"><Link href={`/${p.collection.handle}`}>Sản phẩm tương tự</Link></h3>
            <div className="no-scrollbar flex snap-x gap-2 overflow-x-auto">
              {related.map((x) => <div key={x.handle} className="w-[46%] shrink-0 snap-start sm:w-[31%] lg:w-[calc(20%-0.4rem)]"><ProductCard p={x} /></div>)}
            </div>
          </div>
        )}
        <NewsRow title="Tin khuyến mãi" />
      </Container>
    </>
  );
}

function ProjectPage({ p }: { p: Project }) {
  return (
    <>
      <PageBanner title={p.title} crumbs={[{ title: p.category.title, href: `/${p.category.handle}` }, { title: p.title }]} />
      <section className="mt-4 mb-4">
        <Container className="mb-3">
          <h1 className="mb-3 border-b border-black/10 pb-3 text-2xl font-bold">{p.title}</h1>
          <div className="grid gap-4 lg:grid-cols-2">
            <Html html={p.descriptionHtml} className="self-start rounded-2xl bg-[#f5f5f5] p-6 text-sm" />
            <div>
              <h3 className="mb-3 text-lg font-semibold">Thư viện ảnh</h3>
              <div className="columns-2 gap-2">
                {p.gallery.map((src) => (
                  <a key={src} href={src} target="_blank" rel="noopener noreferrer" className="mb-2 block break-inside-avoid">
                    <img src={src} alt={p.title} className="w-full rounded-lg" loading="lazy" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Container>
        <ContactCta />
      </section>
    </>
  );
}

function ArticleBody({ html }: { html: string }) {
  // The source embeds a promo-product carousel inside one article; the extractor leaves a marker.
  const [before, after] = html.split("<div data-deals></div>");
  return (
    <>
      <Html html={before} />
      {after !== undefined && <><DealBlock /><Html html={after} /></>}
    </>
  );
}

function ArticlePage({ a }: { a: Article }) {
  const related = getArticles().filter((x) => x.blog.handle === a.blog.handle && x.handle !== a.handle);
  return (
    <>
      <PageBanner title={a.title} crumbs={[{ title: a.blog.title, href: `/${a.blog.handle}` }, { title: a.title }]} />
      <article className="mt-4 mb-4">
        <Container>
          <div className="mb-3 grid gap-4 md:grid-cols-[5fr_7fr]">
            <img src={a.image} alt={a.title} className="w-full rounded-lg object-cover" />
            <div>
              <h1 className="mb-3 text-2xl font-semibold">{a.title}</h1>
              <div className="mb-3 flex gap-4 text-sm"><span>{a.author}</span><span>{a.dateLong}</span></div>
              <p className="font-medium italic">{a.summary}</p>
            </div>
          </div>
          {a.toc.length > 0 && (
            <nav className="mb-4 rounded-lg bg-sage p-4 text-white md:w-2/3">
              <div className="mb-1 text-lg font-bold">Nội dung bài viết</div>
              <ul className="list-disc pl-5 text-sm">
                {a.toc.map((t) => <li key={t.id} className={t.level > 2 && a.toc.some((x) => x.level === 2) ? "ml-4" : ""}><a href={`#${t.id}`}>{t.text}</a></li>)}
              </ul>
            </nav>
          )}
          <ArticleBody html={a.contentHtml} />
          <form className="mt-6 mb-6 grid gap-3 border-t border-black/10 pt-4 md:grid-cols-2">
            <h3 className="text-xl font-bold md:col-span-2">Viết bình luận của bạn</h3>
            <input required placeholder="Họ và tên" className="rounded border border-black/15 px-3 py-2" />
            <input required type="email" placeholder="Email" className="rounded border border-black/15 px-3 py-2" />
            <textarea required rows={6} placeholder="Nội dung bình luận" className="rounded border border-black/15 px-3 py-2 md:col-span-2" />
            <button className="rounded bg-gold px-6 py-2 font-semibold text-white md:w-max">Gửi bình luận</button>
            <div className="rounded border border-blue-200 bg-blue-50 px-4 py-3 text-blue-900 md:col-span-2">Bài viết chưa có bình luận nào.</div>
          </form>
          {related.length > 0 && (
            <div>
              <h3 className="mb-3 text-2xl font-bold">Bài viết liên quan</h3>
              <div className="no-scrollbar flex snap-x gap-3 overflow-x-auto md:grid md:grid-cols-3">
                {related.map((x) => <div key={x.handle} className="w-[70%] shrink-0 snap-start md:w-auto"><BlogCard a={x} /></div>)}
              </div>
            </div>
          )}
        </Container>
      </article>
    </>
  );
}

function BlogPage({ b }: { b: Blog }) {
  const items = getArticles(b.articles);
  const service = b.type === "service";
  return (
    <>
      <PageBanner title={b.title} crumbs={[{ title: b.title }]} />
      <Container className="mt-4 mb-6">
        <h1 className="mb-3 text-4xl font-bold">{b.title}</h1>
        {!service && (
          <div className="no-scrollbar mb-4 flex gap-3 overflow-x-auto">
            {site.blogsMenu.map((m) => (
              <Link key={m.href} href={m.href} className={`shrink-0 rounded-md border px-3 py-1.5 text-sm ${m.href === `/${b.handle}` ? "border-gold bg-gold text-white" : "border-black/10"}`}>{m.title}</Link>
            ))}
          </div>
        )}
        {items.length ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((a) => (service ? <ServiceCard key={a.handle} a={a} /> : <BlogCard key={a.handle} a={a} />))}
          </div>
        ) : (
          <EmptyAlert>{b.emptyText || "Danh mục này đang cập nhật bài viết"}</EmptyAlert>
        )}
      </Container>
    </>
  );
}

function ProjectCollectionPage({ c }: { c: ProjectCollection }) {
  return (
    <>
      <PageBanner title={c.title} crumbs={[{ title: c.title }]} />
      <section className="mt-4 mb-4">
        <Container>
          <ul className="no-scrollbar mb-4 flex justify-center gap-2 overflow-x-auto">
            {site.projectMenu.map((m) => (
              <li key={m.href} className="shrink-0">
                <Link href={m.href} className={`block rounded-md px-3 py-1.5 text-sm text-white ${m.href === `/${c.handle}` ? "bg-ink" : "bg-gold"}`}>{m.title}</Link>
              </li>
            ))}
          </ul>
          {c.projects.length ? (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {getProjects(c.projects).map((p) => <ProjectCard key={p.handle} p={p} />)}
            </div>
          ) : (
            <EmptyAlert>Dự án đang được cập nhật.</EmptyAlert>
          )}
        </Container>
      </section>
    </>
  );
}

function GenericPage({ p }: { p: Page }) {
  return (
    <>
      <PageBanner title={p.title} crumbs={[{ title: p.title }]} />
      <Container className="mt-6 mb-6"><Html html={p.html} /></Container>
    </>
  );
}

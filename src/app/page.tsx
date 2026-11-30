import Link from "next/link";
import { getArticles, getProjects, site } from "@/lib/data";
import { HeroSlider } from "@/components/wolf/hero-slider";
import { AboutSection } from "@/components/wolf/about-section";
import { Container, ContactCta, GoldButton, SectionTitle } from "@/components/wolf/common";
import { BlogCard, ProjectTile } from "@/components/wolf/cards";

const h = site.home;

const Intro = ({ s, dark = false }: { s: { small: string; title: string; description: string }; dark?: boolean }) => (
  <div className="grid items-center gap-x-6 lg:grid-cols-2">
    <div><SectionTitle small={s.small} title={s.title} dark={dark} /></div>
    <p className={dark ? "text-white" : ""}>{s.description}</p>
  </div>
);

export default function Home() {
  return (
    <>
      <h1 className="sr-only">{site.name}</h1>
      <HeroSlider />
      <AboutSection />

      <section className="bg-[#f8f8f8] py-12">
        <Container className="grid items-center gap-6 lg:grid-cols-2">
          <div>
            <SectionTitle small={h.why.small} title={h.why.title} />
            <p>{h.why.description}</p>
            <div className="mb-3">
              {h.why.items.map((it) => (
                <div key={it.title} className="mt-3 flex items-center gap-3 border-t border-black/10 pt-3 first:border-0">
                  <div className="grid size-14 shrink-0 place-items-center rounded-full bg-[#e9eeea]"><img src={it.icon} alt="" className="size-7" /></div>
                  <div>
                    <div className="font-bold">{it.title}</div>
                    <p className="text-sm">{it.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {h.why.images.map((src, i) => (
              <div key={src} className={`flex ${i === 1 ? "items-end" : i === 2 ? "items-start" : ""}`}>
                <img src={src} alt="" className={`w-full rounded-2xl object-cover ${i === 0 || i === 3 ? "aspect-[3/4]" : "aspect-[4/3]"}`} />
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-12">
        <Container>
          <Intro s={h.service} />
          <div className="no-scrollbar mt-6 flex snap-x gap-3 overflow-x-auto md:grid md:grid-cols-2 lg:grid-cols-4">
            {h.service.items.map((it) => (
              <div key={it.title} className="relative w-[70%] shrink-0 snap-start overflow-hidden rounded-2xl md:w-auto">
                <img src={it.image} alt={it.title} className="aspect-[3/4] w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <div className="mb-1 text-lg font-bold">{it.title}</div>
                  <div className="mb-2 line-clamp-3 text-sm">{it.text}</div>
                  <Link href={it.href} className="text-sm font-semibold underline">Xem thêm</Link>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center"><GoldButton href={h.service.button.href}>{h.service.button.text}</GoldButton></div>
        </Container>
      </section>

      <section className="py-12">
        <Container>
          <Intro s={h.project} />
          <div className="no-scrollbar mt-6 flex snap-x gap-3 overflow-x-auto">
            {getProjects(h.project.projects).map((p) => (
              <div key={p.handle} className="w-[85%] shrink-0 snap-start sm:w-[48%] lg:w-[calc(33.333%-0.5rem)]"><ProjectTile p={p} /></div>
            ))}
          </div>
          <div className="mt-8 text-center"><GoldButton href={h.project.button.href}>{h.project.button.text}</GoldButton></div>
        </Container>
      </section>

      <section className="bg-night py-12">
        <Container>
          <Intro s={h.procedure} dark />
          <div className="no-scrollbar mt-12 flex snap-x gap-4 overflow-x-auto md:grid md:grid-cols-2 lg:grid-cols-4">
            {h.procedure.steps.map((s) => (
              <div key={s.title} className="w-[70%] shrink-0 snap-start text-white md:w-auto">
                <img src={s.icon} alt="" className="mb-6 size-14 invert" />
                <h3 className="mb-2 text-lg font-bold">{s.title}</h3>
                <p className="text-sm">{s.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-12">
        <Container>
          <div className="grid items-center gap-x-6 lg:grid-cols-2">
            <div>
              <span className="mb-2 block text-[15px] font-bold text-gold uppercase xl:text-[17px]">{h.blog.small}</span>
              <h2 className="mb-3 text-[30px] leading-[1.3] font-extrabold xl:text-[40px] [&_span]:text-gold">
                <Link href="/tin-tuc" dangerouslySetInnerHTML={{ __html: h.blog.title }} />
              </h2>
            </div>
            <p>{h.blog.description}</p>
          </div>
          <div className="no-scrollbar mt-6 flex snap-x gap-4 overflow-x-auto md:grid md:grid-cols-2 lg:grid-cols-3">
            {getArticles(h.blog.articles).map((a) => (
              <div key={a.handle} className="w-[70%] shrink-0 snap-start md:w-auto"><BlogCard a={a} /></div>
            ))}
          </div>
        </Container>
      </section>

      <ContactCta />
    </>
  );
}

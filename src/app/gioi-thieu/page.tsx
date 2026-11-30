import { site } from "@/lib/data";
import { AboutSection } from "@/components/wolf/about-section";
import { Container, PageBanner, SectionTitle } from "@/components/wolf/common";

export const metadata = { title: "Giới thiệu" };

export default function About() {
  const v = site.about.vision;
  return (
    <>
      <PageBanner title="Giới thiệu" crumbs={[{ title: "Giới thiệu" }]} />
      <AboutSection withButton={false} />
      <section className="bg-[linear-gradient(to_bottom,var(--color-night)_55%,#fff_55%)] pt-12 pb-12">
        <Container>
          <div className="grid items-center gap-x-6 lg:grid-cols-2">
            <div><SectionTitle small={v.small} title={v.title} dark /></div>
            <p className="text-white">{v.description}</p>
          </div>
          <div className="mt-6 grid gap-8 rounded-2xl bg-[#f5f5f5] p-6 md:grid-cols-2 md:p-12">
            {v.items.map((it) => (
              <div key={it.title}>
                <div className="grid size-24 place-items-center rounded-full bg-[#e9eeea]"><img src={it.icon} alt="" className="size-10" /></div>
                <div className="mt-6 mb-4 text-xl font-bold">{it.title}</div>
                <p className="text-sm leading-relaxed">{it.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

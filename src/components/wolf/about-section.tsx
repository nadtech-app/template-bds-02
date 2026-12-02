import { StatCount } from "@/components/stat-count";
import { site } from "@/lib/data";
import { Container, GoldButton, SectionTitle } from "./common";

// Shared by the home page and /gioi-thieu (the source reuses the same block).
export function AboutSection({ withButton = true }: { withButton?: boolean }) {
  const a = site.home.about;
  return (
    <section className="bg-contain bg-left bg-no-repeat py-12" style={{ backgroundImage: `url(${site.assets.aboutBg})` }}>
      <Container className="grid items-center gap-6 lg:grid-cols-2">
        <div className="grid grid-cols-2 gap-3">
          {a.images.map((src, i) => (
            <img key={src} src={src} alt="" className={`aspect-[4/4.4] w-full rounded-lg object-cover shadow-lg ${i % 2 ? "translate-y-8" : ""}`} />
          ))}
        </div>
        <div className="mt-8 lg:mt-0">
          <SectionTitle small={a.small} title={a.title} />
          {a.paragraphs.map((p) => <p key={p} className="mb-3">{p}</p>)}
          <div className="my-4 grid grid-cols-3 gap-3">
            {a.stats.map((s) => (
              <div key={s.label}>
                <div className="text-3xl font-extrabold text-gold"><StatCount value={s.number} /></div>
                <div className="text-sm">{s.label}</div>
              </div>
            ))}
          </div>
          {withButton && <GoldButton href={a.button.href}>{a.button.text}</GoldButton>}
        </div>
      </Container>
    </section>
  );
}

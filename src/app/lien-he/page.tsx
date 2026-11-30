import { site } from "@/lib/data";
import { Container, PageBanner } from "@/components/wolf/common";
import { ContactForm } from "@/components/wolf/contact-form";

export const metadata = { title: "Liên hệ" };

export default function Contact() {
  const c = site.contact;
  return (
    <>
      <PageBanner title="Liên hệ" crumbs={[{ title: "Liên hệ" }]} />
      <Container className="mt-8 mb-6 grid gap-6 lg:grid-cols-2">
        <div>
          <h1 className="mb-2 text-2xl font-bold">{site.name}</h1>
          <p className="mb-3">{c.description}</p>
          <ul className="mb-4 list-disc pl-5">
            <li><b>Hotline:</b> <a href={`tel:${c.phone}`} className="text-orange">{c.phoneDisplay}</a></li>
            <li><b>Email:</b> <a href={`mailto:${c.email}`} className="text-orange">{c.email}</a></li>
            <li><b>Zalo:</b> <a href={c.zalo} target="_blank" rel="noopener noreferrer" className="text-orange">{c.phoneDisplay}</a></li>
          </ul>
          <h2 className="mb-3 text-2xl font-bold">Liên hệ với chúng tôi</h2>
          <ContactForm />
        </div>
        <div className="grid min-h-80 place-items-center rounded-lg bg-[#f5f5f5] p-6 text-center">
          <div>
            <p className="mb-2 text-lg font-bold">Gọi ngay cho chúng tôi</p>
            <a href={`tel:${c.phone}`} className="text-3xl font-extrabold text-gold">{c.phoneDisplay}</a>
            <p className="mt-2"><a href={`mailto:${c.email}`}>{c.email}</a></p>
          </div>
        </div>
      </Container>
    </>
  );
}

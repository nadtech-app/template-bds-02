import { site } from "@/lib/data";
import { Container, PageBanner } from "@/components/wolf/common";

export const metadata = { title: "Hệ thống cửa hàng" };

export default function Stores() {
  const c = site.contact;
  return (
    <>
      <PageBanner title="Hệ thống cửa hàng" crumbs={[{ title: "Hệ thống cửa hàng" }]} />
      <Container className="my-10">
        <h1 className="mb-6 text-center text-3xl font-medium">Hệ thống cửa hàng</h1>
        <h5 className="mb-3 text-xl font-bold">Danh sách cửa hàng</h5>
        <div className="rounded bg-[#f5f5f5] p-3 text-sm">
          <p className="mb-1 font-bold">{site.name}</p>
          <p className="mb-1"><b>Số điện thoại:</b> <a href={`tel:${c.phone}`}>{c.phoneDisplay}</a></p>
          <p><b>Email:</b> <a href={`mailto:${c.email}`}>{c.email}</a></p>
        </div>
      </Container>
    </>
  );
}

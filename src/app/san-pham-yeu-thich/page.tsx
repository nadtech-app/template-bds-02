import { Container, EmptyAlert, PageBanner } from "@/components/wolf/common";

export const metadata = { title: "Sản phẩm yêu thích" };

export default function Wishlist() {
  return (
    <>
      <PageBanner title="Sản phẩm yêu thích" crumbs={[{ title: "Sản phẩm yêu thích" }]} />
      <Container className="my-6">
        <h1 className="mb-3 text-center text-2xl font-medium">Sản phẩm yêu thích</h1>
        <EmptyAlert>Bạn chưa có sản phẩm yêu thích nào.</EmptyAlert>
      </Container>
    </>
  );
}

import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Container } from "@/components/Container";

export default function NotFound() {
  return (
    <>
      <PageHeader title="ไม่พบหน้านี้" subtitle="ขออภัย ไม่พบ URL ที่คุณต้องการ" />
      <Container className="py-10">
        <Link
          href="/"
          className="inline-flex rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
        >
          กลับหน้าแรก
        </Link>
      </Container>
    </>
  );
}

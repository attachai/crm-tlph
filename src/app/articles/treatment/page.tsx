import { PageHeader } from "@/components/PageHeader";
import { Container } from "@/components/Container";
import { Card, CardContent } from "@/components/Card";

export const metadata = { title: "การรักษาของเรา" };

export default function TreatmentPage() {
  return (
    <>
      <PageHeader
        title="การรักษาของเรา"
        subtitle="โครงหน้า — นำเสนอภาพรวมการรักษา/มาตรฐาน/ขั้นตอน (ต่อ API ได้)"
      />
      <Container className="py-10">
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-slate-600">
              สามารถเติม section เช่น “ขั้นตอนการเข้ารับบริการ”, “มาตรฐานความปลอดภัย”, “เครื่องมือทางการแพทย์”
              โดยเก็บเป็น object ใน `src/content` หรือดึงจาก API
            </p>
          </CardContent>
        </Card>
      </Container>
    </>
  );
}

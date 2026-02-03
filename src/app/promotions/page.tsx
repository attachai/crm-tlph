import { PageHeader } from "@/components/PageHeader";
import { Container } from "@/components/Container";
import { Card, CardContent, CardHeader } from "@/components/Card";

export const metadata = {
  title: "แพ็กเกจและโปรโมชั่น",
  description: "แพ็กเกจและโปรโมชั่นพิเศษสำหรับสัตว์เลี้ยง โรงพยาบาลสัตว์ทองหล่อ",
};

const categories = [
  "รักษา/ตรวจสุขภาพ",
  "วัคซีน",
  "อาบน้ำตัดขน",
  "ห้องพักสัตว์เลี้ยง",
];

export default function PromotionsPage() {
  return (
    <>
      <PageHeader
        title="แพ็กเกจและโปรโมชั่น"
        subtitle="โครงหน้า — สามารถดึงรายการโปรโมชันจาก API ได้"
      />
      <Container className="py-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => (
            <Card key={c}>
              <CardHeader>
                <div className="text-sm font-semibold text-slate-900">{c}</div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-600">
                  รายการโปรโมชันของหมวดนี้จะถูกดึงจาก API ในอนาคต
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>
    </>
  );
}

import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Container } from "@/components/Container";
import { Card, CardContent, CardHeader } from "@/components/Card";

export const metadata = {
  title: "บริการ",
  description: "รวมบริการทั้งหมดของโรงพยาบาลสัตว์ทองหล่อ ค้นหาแพทย์ ทำนัดหมาย และเพ็ทแคร์",
};

const links = [
  { title: "ค้นหาแพทย์", href: "/services/doctors", desc: "ค้นหาแพทย์และตารางออกตรวจ" },
  { title: "ทำนัดหมาย", href: "/appointment", desc: "ส่งคำขอนัดหมาย" },
  { title: "แพ็กเกจและโปรโมชั่น", href: "/promotions", desc: "ดูโปรโมชันล่าสุด" },
  { title: "เพ็ทแคร์", href: "/services/petcare", desc: "บริการเสริมสำหรับสัตว์เลี้ยง" },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader title="บริการ" subtitle="รวมบริการทั้งหมดของโรงพยาบาลสัตว์ทองหล่อ" />
      <Container className="py-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {links.map((l) => (
            <Link key={l.href} href={l.href}>
              <Card className="hover:bg-slate-50">
                <CardHeader>
                  <div className="text-sm font-semibold text-slate-900">{l.title}</div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-600">{l.desc}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </Container>
    </>
  );
}

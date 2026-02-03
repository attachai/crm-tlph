import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Container } from "@/components/Container";
import { Card, CardContent, CardHeader } from "@/components/Card";
import { branches } from "@/content/branches";

export const dynamicParams = true;

export function generateStaticParams() {
  return branches.map((b) => ({ slug: b.slug }));
}

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const branch = branches.find((b) => b.slug === slug);
  return {
    title: branch?.title ?? "สาขา",
    description: branch?.address,
  };
}

export default async function BranchDetailPage({ params }: Props) {
  const { slug } = await params;
  const branch = branches.find((b) => b.slug === slug);
  if (!branch) return notFound();

  return (
    <>
      <PageHeader title={branch.title} subtitle={branch.address} />
      <Container className="py-10 space-y-6">
        <Card className="overflow-hidden">
          <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
            <Image
              src={branch.image}
              alt={branch.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 1024px"
              priority
            />
            {branch.hours === "24 ชั่วโมง" && (
              <div className="absolute top-4 right-4 rounded-full bg-green-500 px-4 py-2 text-sm font-semibold text-white">
                เปิด 24 ชั่วโมง
              </div>
            )}
          </div>
        </Card>

        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <div className="text-sm font-semibold text-slate-900">
                ข้อมูลติดต่อ
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="text-xl">📍</span>
                <div>
                  <div className="text-sm font-medium text-slate-900">ที่อยู่</div>
                  <div className="text-sm text-slate-600">{branch.address}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-xl">📞</span>
                <div>
                  <div className="text-sm font-medium text-slate-900">โทรศัพท์</div>
                  <a
                    href={`tel:${branch.phone}`}
                    className="text-sm text-slate-600 hover:text-slate-900"
                  >
                    {branch.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-xl">🕐</span>
                <div>
                  <div className="text-sm font-medium text-slate-900">
                    เวลาทำการ
                  </div>
                  <div className="text-sm text-slate-600">{branch.hours}</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="text-sm font-semibold text-slate-900">
                บริการที่สาขานี้
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <span className="h-2 w-2 rounded-full bg-green-500" />
                ตรวจรักษาโรคทั่วไป
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <span className="h-2 w-2 rounded-full bg-green-500" />
                ฉีดวัคซีน
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <span className="h-2 w-2 rounded-full bg-green-500" />
                ตรวจสุขภาพประจำปี
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <span className="h-2 w-2 rounded-full bg-green-500" />
                อาบน้ำตัดขน
              </div>
              {branch.hours === "24 ชั่วโมง" && (
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <span className="h-2 w-2 rounded-full bg-green-500" />
                  ห้องฉุกเฉิน 24 ชม.
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <div className="text-sm font-semibold text-slate-900">
              ต้องการใช้บริการ?
            </div>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-3">
            <Link
              href="/appointment"
              className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
            >
              นัดหมายล่วงหน้า
            </Link>
            <a
              href={`tel:${branch.phone}`}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-50"
            >
              โทรติดต่อ
            </a>
            <Link
              href="/branches"
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-50"
            >
              ← กลับรายการสาขา
            </Link>
          </CardContent>
        </Card>
      </Container>
    </>
  );
}

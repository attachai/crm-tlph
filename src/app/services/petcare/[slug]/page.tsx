import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Container } from "@/components/Container";
import { Card, CardContent, CardHeader } from "@/components/Card";
import { petcareServices } from "@/content/petcare";

export const dynamicParams = true;

export function generateStaticParams() {
  return petcareServices.map((p) => ({ slug: p.slug }));
}

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = petcareServices.find((p) => p.slug === slug);
  return {
    title: service?.title ?? "เพ็ทแคร์",
    description: service?.description,
  };
}

export default async function PetcareDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = petcareServices.find((p) => p.slug === slug);
  if (!service) return notFound();

  return (
    <>
      <PageHeader title={service.title} subtitle="บริการเพ็ทแคร์" />
      <Container className="py-10 space-y-6">
        <Card className="overflow-hidden">
          <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
            <Image
              src={service.image}
              alt={service.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 1024px"
              priority
            />
          </div>
          <CardContent className="pt-5">
            <div className="text-sm font-semibold text-slate-900 mb-2">
              รายละเอียดบริการ
            </div>
            <p className="text-sm leading-6 text-slate-600">
              {service.description}
            </p>
          </CardContent>
        </Card>

        {service.features.length > 0 && (
          <Card>
            <CardHeader>
              <div className="text-sm font-semibold text-slate-900">
                จุดเด่นของบริการ
              </div>
            </CardHeader>
            <CardContent>
              <ul className="grid gap-2 sm:grid-cols-2">
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-sm text-slate-600"
                  >
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                    {feature}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}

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
            <Link
              href="/contact"
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-50"
            >
              ติดต่อสอบถาม
            </Link>
            <Link
              href="/services/petcare"
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-50"
            >
              ← กลับรายการเพ็ทแคร์
            </Link>
          </CardContent>
        </Card>
      </Container>
    </>
  );
}

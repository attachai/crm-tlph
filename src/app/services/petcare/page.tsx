import Link from "next/link";
import Image from "next/image";
import { PageHeader } from "@/components/PageHeader";
import { Container } from "@/components/Container";
import { petcareServices } from "@/content/petcare";

export const metadata = {
  title: "เพ็ทแคร์",
  description: "ยกระดับความสุข ให้ลูกรักของคุณได้รับสิ่งที่ดีที่สุด",
};

export default function PetcarePage() {
  return (
    <>
      <PageHeader
        title="เพ็ทแคร์"
        subtitle="ยกระดับความสุข ให้ลูกรักของคุณได้รับสิ่งที่ดีที่สุด"
      />
      <Container className="py-10">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {petcareServices.map((p) => (
            <Link
              key={p.slug}
              href={`/services/petcare/${p.slug}`}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft transition-shadow hover:shadow-md"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <div className="p-5">
                <div className="text-sm font-semibold text-slate-900 group-hover:text-slate-700">
                  {p.title}
                </div>
                <p className="mt-2 line-clamp-2 text-xs leading-5 text-slate-500">
                  {p.description}
                </p>
                <div className="mt-3 text-xs font-medium text-slate-900">
                  ดูรายละเอียด →
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </>
  );
}

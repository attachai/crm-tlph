import Link from "next/link";
import Image from "next/image";
import { PageHeader } from "@/components/PageHeader";
import { Container } from "@/components/Container";
import { branches } from "@/content/branches";

export const metadata = {
  title: "สาขาทั้งหมด",
  description: "ค้นหาสาขาโรงพยาบาลสัตว์ทองหล่อ ทั้งกรุงเทพฯ ต่างจังหวัด และต่างประเทศ",
};

export default function BranchesPage() {
  return (
    <>
      <PageHeader
        title="ค้นหาสาขาโรงพยาบาลสัตว์ทองหล่อ"
        subtitle="สาขาโรงพยาบาลสัตว์ทองหล่อ ทั้งกรุงเทพฯ ต่างจังหวัด และต่างประเทศ"
      />
      <Container className="py-10">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {branches.map((b) => (
            <Link
              key={b.slug}
              href={`/branches/${b.slug}`}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft transition-shadow hover:shadow-md"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                <Image
                  src={b.image}
                  alt={b.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                {b.hours === "24 ชั่วโมง" && (
                  <div className="absolute top-3 right-3 rounded-full bg-green-500 px-3 py-1 text-xs font-semibold text-white">
                    24 ชม.
                  </div>
                )}
              </div>
              <div className="p-5">
                <div className="font-semibold text-slate-900">{b.title}</div>
                <div className="mt-2 space-y-1 text-sm text-slate-500">
                  <div className="flex items-center gap-2">
                    <span>📍</span>
                    <span className="line-clamp-1">{b.address}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>📞</span>
                    <span>{b.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>🕐</span>
                    <span>{b.hours}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </>
  );
}

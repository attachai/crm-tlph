import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/Container";
import { centers } from "@/content/centers";
import { centerDetails } from "@/content/centerDetails";
import { getDoctorsBySpecialization } from "@/content/doctors";

export const metadata = {
  title: "ศูนย์และคลินิก",
  description: "ทีมสัตวแพทย์เฉพาะทาง ครอบคลุมทุกด้านสำหรับสัตว์เลี้ยงของคุณ",
};

const centersPageContent = {
  hero: {
    title: "ศูนย์และคลินิกเฉพาะทาง",
    subtitle: "ทีมสัตวแพทย์ผู้เชี่ยวชาญพร้อมดูแลสัตว์เลี้ยงของคุณอย่างครบวงจร",
    image: "https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?w=1200&h=600&fit=crop",
  },
  stats: [
    { label: "ศูนย์เฉพาะทาง", value: "21", icon: "🏥" },
    { label: "สัตวแพทย์", value: "100+", icon: "👨‍⚕️" },
    { label: "ปีประสบการณ์", value: "30+", icon: "🏆" },
    { label: "เปิดบริการ", value: "24 ชม.", icon: "⏰" },
  ],
  categories: [
    { id: "all", label: "ทั้งหมด" },
    { id: "center", label: "ศูนย์เฉพาะทาง" },
    { id: "clinic", label: "คลินิก" },
    { id: "service", label: "บริการ" },
  ],
};

export default function CentersPage() {
  return (
    <>
      <div className="relative bg-slate-900 text-white">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src={centersPageContent.hero.image}
            alt={centersPageContent.hero.title}
            fill
            className="object-cover opacity-30"
            priority
          />
        </div>
        <Container className="relative py-16">
          <h1 className="text-3xl font-bold sm:text-4xl">{centersPageContent.hero.title}</h1>
          <p className="mt-2 text-lg text-slate-300">{centersPageContent.hero.subtitle}</p>
        </Container>
      </div>

      <Container className="py-12">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-12">
          {centersPageContent.stats.map((stat) => (
            <div key={stat.label} className="text-center rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
              <div className="text-sm text-slate-600">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {centers.map((c) => {
            const detail = centerDetails[c.slug];
            return (
              <Link
                key={c.slug}
                href={`/centers/${c.slug}`}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft transition-shadow hover:shadow-md"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                  <Image
                    src={detail?.heroImage || c.image}
                    alt={c.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  {detail && (
                    <div className="absolute bottom-3 left-3 flex gap-2">
                      {detail.highlights?.slice(0, 2).map((h) => (
                        <span key={h.label} className="rounded-full bg-white/90 px-2 py-1 text-xs font-medium text-slate-900">
                          {h.icon} {h.value}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-slate-900 group-hover:text-slate-700">
                    {c.title}
                  </h3>
                  {detail?.subtitle && (
                    <p className="mt-1 text-sm text-slate-500">{detail.subtitle}</p>
                  )}
                  <p className="mt-2 line-clamp-2 text-sm text-slate-600">
                    {c.description}
                  </p>
                  {(() => {
                    const doctors = getDoctorsBySpecialization(c.slug);
                    if (doctors.length === 0) return null;
                    return (
                      <div className="mt-3 flex items-center gap-2">
                        <div className="flex -space-x-2">
                          {doctors.slice(0, 3).map((doc) => (
                            <div key={doc.id} className="relative w-6 h-6 rounded-full border-2 border-white overflow-hidden">
                              <Image src={doc.image} alt={doc.name} fill className="object-cover" />
                            </div>
                          ))}
                        </div>
                        <span className="text-xs text-slate-500">
                          {doctors.length} แพทย์
                        </span>
                      </div>
                    );
                  })()}
                  <div className="mt-3 text-sm font-medium text-slate-900">
                    ดูรายละเอียด →
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </Container>

      <div className="bg-slate-900 text-white">
        <Container className="py-12">
          <div className="text-center">
            <h2 className="text-2xl font-bold">ต้องการนัดพบแพทย์เฉพาะทาง?</h2>
            <p className="mt-2 text-slate-300">ทีมสัตวแพทย์ผู้เชี่ยวชาญพร้อมให้บริการคุณตลอด 24 ชั่วโมง</p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <Link
                href="/appointment"
                className="rounded-xl bg-white px-6 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-100"
              >
                นัดหมายล่วงหน้า
              </Link>
              <Link
                href="/contact"
                className="rounded-xl border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20"
              >
                ติดต่อสอบถาม
              </Link>
            </div>
          </div>
        </Container>
      </div>
    </>
  );
}

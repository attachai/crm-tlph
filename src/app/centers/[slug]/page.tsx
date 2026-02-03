import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { Card, CardContent } from "@/components/Card";
import { centers } from "@/content/centers";
import { centerDetails } from "@/content/centerDetails";
import { getDoctorsBySpecialization } from "@/content/doctors";
import { branches } from "@/content/branches";
import { getArticlesByCenter } from "@/content/articles";

export const dynamicParams = true;

export function generateStaticParams() {
  return centers.map((c) => ({ slug: c.slug }));
}

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const center = centers.find((c) => c.slug === slug);
  const detail = centerDetails[slug];
  return {
    title: detail?.title ?? center?.title ?? "ศูนย์และคลินิก",
    description: detail?.intro ?? center?.description,
  };
}

export default async function CenterDetailPage({ params }: Props) {
  const { slug } = await params;
  const center = centers.find((c) => c.slug === slug);
  if (!center) return notFound();

  const detail = centerDetails[slug];

  return (
    <>
      <div className="relative bg-slate-900 text-white">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src={detail?.heroImage || center.image}
            alt={detail?.title || center.title}
            fill
            className="object-cover opacity-30"
            priority
          />
        </div>
        <Container className="relative py-16">
          <Link href="/centers" className="text-sm text-slate-300 hover:text-white mb-4 inline-block">
            ← ศูนย์และคลินิกทั้งหมด
          </Link>
          <h1 className="text-3xl font-bold sm:text-4xl">{detail?.title ?? center.title}</h1>
          <p className="mt-2 text-lg text-slate-300">{detail?.subtitle ?? center.description}</p>
          {detail?.highlights && (
            <div className="mt-6 flex flex-wrap gap-4">
              {detail.highlights.map((h) => (
                <div key={h.label} className="rounded-xl bg-white/10 backdrop-blur px-4 py-2">
                  <span className="text-xl mr-2">{h.icon}</span>
                  <span className="font-semibold">{h.value}</span>
                  <span className="text-slate-300 ml-1 text-sm">{h.label}</span>
                </div>
              ))}
            </div>
          )}
        </Container>
      </div>

      <Container className="py-12">
        {detail?.intro && (
          <div className="max-w-3xl mb-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">เกี่ยวกับศูนย์</h2>
            <p className="text-slate-600 leading-relaxed">{detail.intro}</p>
          </div>
        )}

        {detail?.caseTypes && detail.caseTypes.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">ประเภทเคสการรักษา</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {detail.caseTypes.map((caseType) => (
                <div
                  key={caseType.title}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft"
                >
                  {caseType.icon && <span className="text-3xl">{caseType.icon}</span>}
                  <h3 className="mt-2 font-semibold text-slate-900">{caseType.title}</h3>
                  {caseType.description && (
                    <p className="mt-1 text-sm text-slate-600">{caseType.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {detail?.careProcess && detail.careProcess.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">การดูแลการรักษา</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {detail.careProcess.map((step) => (
                <div
                  key={step.step}
                  className="relative rounded-2xl border border-slate-200 bg-white p-5 shadow-soft"
                >
                  <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-sm">
                    {step.step}
                  </div>
                  <span className="text-3xl">{step.icon}</span>
                  <h3 className="mt-2 font-semibold text-slate-900">{step.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {detail?.treatments && detail.treatments.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">การรักษาของเรา</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {detail.treatments.map((treatment) => (
                <Card key={treatment.id}>
                  <CardContent className="pt-6 text-center">
                    <span className="text-4xl">{treatment.icon}</span>
                    <h3 className="mt-3 font-semibold text-slate-900">{treatment.title}</h3>
                    <p className="mt-2 text-sm text-slate-600">{treatment.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {detail?.diagnostics && detail.diagnostics.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">บริการตรวจวินิจฉัย</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {detail.diagnostics.map((diagnostic) => (
                <div
                  key={diagnostic}
                  className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4"
                >
                  <span className="text-green-500 text-xl">✓</span>
                  <span className="text-slate-700">{diagnostic}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </Container>

      {(() => {
        const doctors = getDoctorsBySpecialization(slug);
        const getBranchTitle = (branchSlug: string) => {
          const branch = branches.find((b) => b.slug === branchSlug);
          return branch?.title || branchSlug;
        };
        if (doctors.length === 0) return null;
        return (
          <div className="bg-brand-50">
            <Container className="py-12">
              <h2 className="text-2xl font-bold text-brand-700 mb-6">แพทย์ประจำศูนย์</h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {doctors.map((doctor) => (
                  <Card key={doctor.id} className="overflow-hidden hover:shadow-lg transition-shadow text-center">
                    <CardContent className="p-6">
                      <div className="flex justify-center mb-4">
                        <div className="relative w-28 h-28 rounded-full ring-4 ring-brand-100 overflow-hidden">
                          <Image
                            src={doctor.image}
                            alt={doctor.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                      </div>
                      <h3 className="text-lg font-bold text-brand-600 mb-1">{doctor.name}</h3>
                      <p className="text-sm text-slate-500 mb-3">{doctor.position}</p>
                      <div className="flex flex-wrap justify-center gap-2 mb-4">
                        {doctor.branches.map((branch) => (
                          <span
                            key={branch}
                            className="px-3 py-1 bg-brand-50 text-brand-600 text-xs rounded-full border border-brand-100"
                          >
                            {getBranchTitle(branch)}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center justify-center gap-4 pt-4 border-t border-slate-100">
                        <Link
                          href="/appointment"
                          className="inline-flex items-center gap-2 px-5 py-2 bg-brand-500 text-white text-sm font-medium rounded-lg hover:bg-brand-600 transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          ทำนัด
                        </Link>
                        <Link
                          href="/services/doctors"
                          className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-brand-600 transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                          </svg>
                          รายละเอียด
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </Container>
          </div>
        );
      })()}

      {detail?.faq && detail.faq.length > 0 && (
        <Container className="py-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">คำถามที่พบบ่อย</h2>
          <div className="max-w-3xl space-y-4">
            {detail.faq.map((item, index) => (
              <div key={index} className="rounded-2xl border border-slate-200 bg-white p-5">
                <h3 className="font-semibold text-slate-900">{item.question}</h3>
                <p className="mt-2 text-slate-600">{item.answer}</p>
              </div>
            ))}
          </div>
        </Container>
      )}

      {!detail && (
        <Container className="py-12">
          <Card>
            <CardContent className="p-6">
              <h2 className="font-semibold text-slate-900 mb-2">รายละเอียด</h2>
              <p className="text-slate-600">{center.description}</p>
            </CardContent>
          </Card>
        </Container>
      )}

      {/* Related Articles */}
      {(() => {
        const relatedArticles = getArticlesByCenter(slug);
        if (relatedArticles.length === 0) return null;
        return (
          <Container className="py-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-slate-900">บทความที่เกี่ยวข้อง</h2>
              <Link href="/articles" className="text-brand-600 hover:text-brand-700 text-sm font-medium">
                ดูทั้งหมด →
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedArticles.slice(0, 3).map((article) => (
                <Link key={article.id} href={`/articles/${article.slug}`}>
                  <Card className="overflow-hidden hover:shadow-lg transition-shadow group h-full">
                    <div className="relative aspect-video overflow-hidden bg-slate-100">
                      <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-3 left-3">
                        <span className="px-3 py-1 bg-brand-500 text-white text-xs font-medium rounded-full">
                          {article.category}
                        </span>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-semibold text-slate-900 mb-2 line-clamp-2 group-hover:text-brand-600 transition-colors">
                        {article.title}
                      </h3>
                      <p className="text-sm text-slate-600 line-clamp-2">
                        {article.excerpt}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </Container>
        );
      })()}

      <div className="bg-slate-900 text-white">
        <Container className="py-12">
          <div className="text-center">
            <h2 className="text-2xl font-bold">พร้อมนัดพบแพทย์ผู้เชี่ยวชาญ?</h2>
            <p className="mt-2 text-slate-300">ทีมสัตวแพทย์เฉพาะทางพร้อมดูแลสัตว์เลี้ยงของคุณ</p>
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
              <Link
                href="/centers"
                className="rounded-xl border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20"
              >
                ศูนย์และคลินิกทั้งหมด
              </Link>
            </div>
          </div>
        </Container>
      </div>
    </>
  );
}

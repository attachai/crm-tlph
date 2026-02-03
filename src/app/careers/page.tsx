import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/Container";
import { Card, CardContent } from "@/components/Card";
import { careersContent } from "@/content/careers";

export const metadata = {
  title: "ร่วมงานกับเรา",
  description: "ร่วมงานกับโรงพยาบาลสัตว์ทองหล่อ ตำแหน่งงานว่างและสวัสดิการ",
};

export default function CareersPage() {
  return (
    <>
      <div className="relative bg-slate-900 text-white">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src={careersContent.hero.image}
            alt={careersContent.hero.title}
            fill
            className="object-cover opacity-30"
            priority
          />
        </div>
        <Container className="relative py-16">
          <h1 className="text-3xl font-bold sm:text-4xl">{careersContent.hero.title}</h1>
          <p className="mt-2 text-lg text-slate-300">{careersContent.hero.subtitle}</p>
        </Container>
      </div>

      <Container className="py-12">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-slate-900">{careersContent.intro.title}</h2>
          <p className="mt-2 text-slate-600 max-w-2xl mx-auto">{careersContent.intro.description}</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-12">
          {careersContent.benefits.map((benefit) => (
            <Card key={benefit.title}>
              <CardContent className="pt-6 text-center">
                <div className="text-4xl mb-4">{benefit.icon}</div>
                <div className="font-semibold text-slate-900">{benefit.title}</div>
                <p className="mt-2 text-sm text-slate-600">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>

      <div className="bg-slate-50">
        <Container className="py-12">
          <h2 className="text-2xl font-bold text-slate-900 text-center mb-8">ตำแหน่งงานที่เปิดรับ</h2>
          <div className="space-y-6">
            {careersContent.positions.map((pos) => (
              <Card key={pos.id}>
                <CardContent className="p-6">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900">{pos.title}</h3>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
                          {pos.department}
                        </span>
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
                          {pos.location}
                        </span>
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
                          {pos.type}
                        </span>
                        <span className="rounded-full bg-green-100 px-3 py-1 text-xs text-green-700">
                          {pos.openings} ตำแหน่ง
                        </span>
                      </div>
                    </div>
                    <Link
                      href={careersContent.applyMethods[0].href}
                      target="_blank"
                      className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
                    >
                      สมัครงาน
                    </Link>
                  </div>

                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <h4 className="text-sm font-semibold text-slate-900 mb-2">ลักษณะงาน</h4>
                      <ul className="space-y-1">
                        {pos.responsibilities.map((r, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                            <span className="text-slate-400">•</span>
                            {r}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-slate-900 mb-2">คุณสมบัติ</h4>
                      <ul className="space-y-1">
                        {pos.qualifications.map((q, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                            <span className="text-slate-400">•</span>
                            {q}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </div>

      <Container className="py-12">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-6">วิธีสมัครงาน</h2>
            <div className="space-y-4">
              {careersContent.applyMethods.map((method, index) => (
                <a
                  key={method.method}
                  href={method.href}
                  target={method.href.startsWith("http") ? "_blank" : undefined}
                  className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-soft transition-shadow hover:shadow-md"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center font-semibold">
                    {index + 1}
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900">{method.method}</div>
                    <div className="text-sm text-slate-600">{method.description}</div>
                    <div className="text-sm text-slate-500">{method.value}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-6">เอกสารที่ต้องเตรียม</h2>
            <Card>
              <CardContent className="p-6">
                <ul className="space-y-3">
                  {careersContent.requiredDocuments.map((doc, index) => (
                    <li key={index} className="flex items-center gap-3 text-slate-600">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-xs font-medium text-slate-600">
                        {index + 1}
                      </span>
                      {doc}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </Container>

      <div className="bg-slate-900 text-white">
        <Container className="py-12">
          <div className="text-center">
            <h2 className="text-2xl font-bold">พร้อมเริ่มต้นอาชีพใหม่กับเราหรือยัง?</h2>
            <p className="mt-2 text-slate-300">ส่ง Resume มาที่เราได้เลย เราพร้อมต้อนรับคุณเข้าสู่ครอบครัวทองหล่อ</p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <a
                href={careersContent.applyMethods[0].href}
                target="_blank"
                className="rounded-xl bg-white px-6 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-100"
              >
                สมัครงานผ่าน LINE
              </a>
              <a
                href={careersContent.applyMethods[1].href}
                className="rounded-xl border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20"
              >
                ส่ง Resume ทางอีเมล
              </a>
            </div>
          </div>
        </Container>
      </div>
    </>
  );
}

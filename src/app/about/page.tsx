import Link from "next/link";
import Image from "next/image";
import { PageHeader } from "@/components/PageHeader";
import { Container } from "@/components/Container";
import { Card, CardContent, CardHeader } from "@/components/Card";
import { aboutContent } from "@/content/about";

export const metadata = {
  title: "ข้อมูลโรงพยาบาล",
  description: "รู้จักโรงพยาบาลสัตว์ทองหล่อ โรงพยาบาลสัตว์ 24 ชั่วโมงแห่งแรกของประเทศไทย",
};

export default function AboutPage() {
  return (
    <>
      <div className="relative bg-slate-900 text-white">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src={aboutContent.hero.image}
            alt={aboutContent.hero.title}
            fill
            className="object-cover opacity-30"
            priority
          />
        </div>
        <Container className="relative py-16">
          <h1 className="text-3xl font-bold sm:text-4xl">{aboutContent.hero.title}</h1>
          <p className="mt-2 text-lg text-slate-300">{aboutContent.hero.subtitle}</p>
        </Container>
      </div>

      <Container className="py-12">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">{aboutContent.intro.title}</h2>
            <div className="mt-4 space-y-4 text-slate-600 leading-7 whitespace-pre-line">
              {aboutContent.intro.content}
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-100">
            <Image
              src={aboutContent.intro.image}
              alt={aboutContent.intro.title}
              fill
              className="object-cover"
            />
          </div>
        </div>
      </Container>

      <div className="bg-slate-50">
        <Container className="py-12">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {aboutContent.stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-slate-900">{stat.value}</div>
                <div className="mt-1 text-sm text-slate-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </Container>
      </div>

      <Container className="py-12">
        <h2 className="text-2xl font-bold text-slate-900 text-center mb-8">จุดเด่นของเรา</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {aboutContent.highlights.map((item) => (
            <Card key={item.title}>
              <CardContent className="pt-6 text-center">
                <div className="text-4xl mb-4">{item.icon}</div>
                <div className="font-semibold text-slate-900">{item.title}</div>
                <p className="mt-2 text-sm text-slate-600">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>

      <div className="bg-slate-900 text-white">
        <Container className="py-12">
          <div className="grid gap-8 lg:grid-cols-2 items-center">
            <div className="relative mx-auto h-48 w-48 overflow-hidden rounded-full bg-slate-800">
              <Image
                src={aboutContent.founder.image}
                alt={aboutContent.founder.name}
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="text-2xl font-bold">ประวัติผู้ก่อตั้ง</h2>
              <h3 className="mt-2 text-xl text-slate-300">{aboutContent.founder.name}</h3>
              <p className="text-sm text-slate-400">{aboutContent.founder.position}</p>
              <div className="mt-4 text-slate-300 leading-7 whitespace-pre-line text-sm">
                {aboutContent.founder.bio}
              </div>
            </div>
          </div>
        </Container>
      </div>

      <Container className="py-12">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">{aboutContent.mission.title}</h2>
            <div className="mt-4 space-y-4 text-slate-600 leading-7 whitespace-pre-line">
              {aboutContent.mission.content}
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-100">
            <Image
              src={aboutContent.mission.image}
              alt={aboutContent.mission.title}
              fill
              className="object-cover"
            />
          </div>
        </div>
      </Container>

      <div className="bg-slate-50">
        <Container className="py-12">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-slate-900">ต้องการใช้บริการ?</h2>
            <p className="mt-2 text-slate-600">เราพร้อมดูแลสัตว์เลี้ยงของคุณตลอด 24 ชั่วโมง</p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <Link
                href="/appointment"
                className="rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800"
              >
                ทำนัดหมาย
              </Link>
              <Link
                href="/branches"
                className="rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50"
              >
                ค้นหาสาขา
              </Link>
              <Link
                href="/contact"
                className="rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50"
              >
                ติดต่อเรา
              </Link>
            </div>
          </div>
        </Container>
      </div>
    </>
  );
}

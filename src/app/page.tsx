import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/Container";
import { Card, CardContent, CardHeader } from "@/components/Card";
import { Badge } from "@/components/Badge";
import { homeContent } from "@/content/home";
import { centers } from "@/content/centers";
import { branches } from "@/content/branches";
import { petcareServices } from "@/content/petcare";

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <div className="relative bg-gradient-to-b from-slate-900 to-slate-800 text-white">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src={homeContent.hero.image}
            alt="โรงพยาบาลสัตว์ทองหล่อ"
            fill
            className="object-cover opacity-30"
            priority
          />
        </div>
        <Container className="relative py-16 sm:py-24">
          <div className="max-w-2xl">
            <Badge className="bg-white/20 text-white border-white/30">
              เปิดให้บริการ 24 ชั่วโมง
            </Badge>
            <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
              {homeContent.hero.title}
            </h1>
            <p className="mt-4 text-lg text-slate-300">
              <span className="font-semibold text-white">
                {homeContent.hero.subtitle}
              </span>{" "}
              — {homeContent.hero.tagline}
            </p>
            <p className="mt-4 text-base leading-7 text-slate-300">
              {homeContent.hero.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {homeContent.hero.ctas.map((c) => (
                <Link
                  key={c.href}
                  href={c.href}
                  className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-100"
                >
                  {c.label}
                </Link>
              ))}
              <Link
                href="/branches"
                className="rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20"
              >
                ค้นหาสาขาใกล้บ้าน
              </Link>
            </div>
          </div>
        </Container>
      </div>

      {/* Highlights Section */}
      <Container className="py-12">
        <div className="grid gap-6 md:grid-cols-3">
          {homeContent.highlights.map((h) => (
            <Card key={h.title} className="overflow-hidden group">
              <div className="relative aspect-[3/2] overflow-hidden bg-slate-100">
                <Image
                  src={h.image}
                  alt={h.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="text-2xl mb-1">{h.icon}</div>
                  <div className="font-semibold">{h.title}</div>
                  <div className="text-sm text-white/80">{h.subtitle}</div>
                </div>
              </div>
              <CardContent className="pt-4">
                <p className="text-sm leading-6 text-slate-600">
                  {h.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>

      {/* Stats Section */}
      <div className="bg-slate-900 text-white">
        <Container className="py-12">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {homeContent.stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-3xl font-bold text-white">{s.value}</div>
                <div className="mt-2 text-sm text-slate-400">{s.label}</div>
              </div>
            ))}
          </div>
        </Container>
      </div>

      {/* Petcare Section with Images */}
      <Container className="py-12">
        <div className="flex items-end justify-between gap-6 mb-6">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">เพ็ทแคร์</h2>
            <p className="mt-1 text-slate-600">
              ยกระดับความสุข ให้ลูกรักของคุณได้รับสิ่งที่ดีที่สุด
            </p>
          </div>
          <Link
            href="/services/petcare"
            className="text-sm font-medium text-slate-900 hover:underline"
          >
            ดูทั้งหมด →
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {petcareServices.slice(0, 6).map((p) => (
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
                <div className="font-semibold text-slate-900">{p.title}</div>
                <p className="mt-2 line-clamp-2 text-sm text-slate-500">
                  {p.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </Container>

      {/* Packages Section */}
      <div className="bg-slate-50">
        <Container className="py-12">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-slate-900">
              แพ็กเกจและโปรโมชั่น
            </h2>
            <p className="mt-2 text-slate-600">ให้เราดูแลลูกของคุณ</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {homeContent.packages.map((pkg) => (
              <Link
                key={pkg.title}
                href={pkg.href}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft transition-shadow hover:shadow-md"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                  <Image
                    src={pkg.image}
                    alt={pkg.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 640px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="text-lg font-semibold text-white">
                      {pkg.title}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </div>

      {/* Why Choose Us Section */}
      <Container className="py-12">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-slate-900">
            ทำไมต้องเลือกโรงพยาบาลสัตว์ทองหล่อ ?
          </h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {homeContent.whyChooseUs.map((item) => (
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

      {/* Centers Section */}
      <div className="bg-slate-50">
        <Container className="py-12">
          <div className="flex items-end justify-between gap-6 mb-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">ศูนย์และคลินิก</h2>
              <p className="mt-1 text-slate-600">
                ทีมสัตวแพทย์เฉพาะทาง ครอบคลุมทุกด้าน
              </p>
            </div>
            <Link
              href="/centers"
              className="text-sm font-medium text-slate-900 hover:underline"
            >
              ดูทั้งหมด →
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {centers.slice(0, 8).map((c) => (
              <Link
                key={c.slug}
                href={`/centers/${c.slug}`}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft transition-shadow hover:shadow-md"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                  <Image
                    src={c.image}
                    alt={c.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 640px) 50vw, 25vw"
                  />
                </div>
                <div className="p-4">
                  <div className="font-semibold text-slate-900 text-sm">
                    {c.title}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </div>

      {/* Branch Search Section */}
      <Container className="py-12">
        <div className="rounded-2xl bg-slate-900 p-8 text-center text-white">
          <h2 className="text-2xl font-bold">
            ค้นหาสาขาโรงพยาบาลสัตว์ทองหล่อ ใกล้บ้านคุณ
          </h2>
          <p className="mt-2 text-slate-300">
            สาขาโรงพยาบาลสัตว์ทองหล่อ ทั้งกรุงเทพฯ ต่างจังหวัด และต่างประเทศ
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link
              href="/branches"
              className="rounded-xl bg-white px-6 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-100"
            >
              ค้นหาสาขา
            </Link>
            <Link
              href="/appointment"
              className="rounded-xl border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20"
            >
              นัดหมายล่วงหน้า
            </Link>
          </div>
        </div>
      </Container>

      {/* Awards Section */}
      <div className="bg-slate-50">
        <Container className="py-12">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-slate-900">รางวัลและการรับรอง</h2>
          </div>
          <div className="flex flex-wrap justify-center gap-8">
            {homeContent.awards.map((award) => (
              <div key={award.title} className="text-center">
                <div className="relative mx-auto h-24 w-24 overflow-hidden rounded-full bg-white shadow-soft">
                  <Image
                    src={award.image}
                    alt={award.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="mt-3 text-sm font-medium text-slate-900">
                  {award.title}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </div>
    </>
  );
}

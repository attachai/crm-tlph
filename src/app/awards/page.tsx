import Image from "next/image";
import { Container } from "@/components/Container";
import { Card, CardContent } from "@/components/Card";
import { awardsContent } from "@/content/awards";

export const metadata = {
  title: "รางวัลและการรับรอง",
  description: "รางวัลและการรับรองคุณภาพของโรงพยาบาลสัตว์ทองหล่อ",
};

export default function AwardsPage() {
  return (
    <>
      <div className="relative bg-slate-900 text-white">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src={awardsContent.hero.image}
            alt={awardsContent.hero.title}
            fill
            className="object-cover opacity-30"
            priority
          />
        </div>
        <Container className="relative py-16">
          <h1 className="text-3xl font-bold sm:text-4xl">{awardsContent.hero.title}</h1>
          <p className="mt-2 text-lg text-slate-300">{awardsContent.hero.subtitle}</p>
        </Container>
      </div>

      <Container className="py-12">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-slate-900">{awardsContent.intro.title}</h2>
          <p className="mt-2 text-slate-600 max-w-3xl mx-auto">{awardsContent.intro.description}</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-12">
          {awardsContent.stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-bold text-slate-900">{stat.value}</div>
              <div className="mt-1 text-sm text-slate-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </Container>

      <div className="bg-slate-50">
        <Container className="py-12">
          <h2 className="text-2xl font-bold text-slate-900 text-center mb-8">รางวัลที่ได้รับ</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {awardsContent.awards.map((award) => (
              <Card key={award.id} className="overflow-hidden">
                <div className="relative aspect-square overflow-hidden bg-slate-100">
                  <Image
                    src={award.image}
                    alt={award.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <CardContent className="pt-4">
                  <div className="text-xs text-slate-500 mb-1">{award.year} • {award.organization}</div>
                  <h3 className="font-semibold text-slate-900">{award.title}</h3>
                  <p className="mt-1 text-sm text-slate-500">{award.category}</p>
                  <p className="mt-2 text-sm text-slate-600">{award.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </div>

      <Container className="py-12">
        <h2 className="text-2xl font-bold text-slate-900 text-center mb-8">การรับรองคุณภาพ</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {awardsContent.certifications.map((cert) => (
            <Card key={cert.title}>
              <CardContent className="pt-6 text-center">
                <div className="text-4xl mb-4">{cert.icon}</div>
                <div className="font-semibold text-slate-900">{cert.title}</div>
                <p className="mt-2 text-sm text-slate-600">{cert.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>
    </>
  );
}

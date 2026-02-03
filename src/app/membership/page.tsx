import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/Container";
import { Card, CardContent } from "@/components/Card";
import { membershipContent } from "@/content/membership";

export const metadata = {
  title: "สมาชิก",
  description: "สิทธิประโยชน์และบริการสำหรับสมาชิกโรงพยาบาลสัตว์ทองหล่อ",
};

export default function MembershipPage() {
  return (
    <>
      <div className="relative bg-slate-900 text-white">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src={membershipContent.hero.image}
            alt={membershipContent.hero.title}
            fill
            className="object-cover opacity-30"
            priority
          />
        </div>
        <Container className="relative py-16">
          <h1 className="text-3xl font-bold sm:text-4xl">{membershipContent.hero.title}</h1>
          <p className="mt-2 text-lg text-slate-300">{membershipContent.hero.subtitle}</p>
        </Container>
      </div>

      <Container className="py-12">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-slate-900">{membershipContent.intro.title}</h2>
          <p className="mt-2 text-slate-600 max-w-2xl mx-auto">{membershipContent.intro.description}</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {membershipContent.tiers.map((tier) => (
            <Card key={tier.slug} className="overflow-hidden">
              <div
                className="h-2"
                style={{ backgroundColor: tier.color }}
              />
              <CardContent className="pt-6">
                <div className="text-center mb-4">
                  <span className="text-4xl">{tier.icon}</span>
                  <h3 className="mt-2 text-xl font-bold text-slate-900">{tier.name}</h3>
                  {tier.minSpend > 0 && (
                    <p className="text-sm text-slate-500">
                      ยอดใช้จ่ายขั้นต่ำ {tier.minSpend.toLocaleString()} บาท/ปี
                    </p>
                  )}
                </div>
                <ul className="space-y-2">
                  {tier.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-2 text-sm text-slate-600">
                      <span className="text-green-500 mt-0.5">✓</span>
                      {perk}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>

      <div className="bg-slate-50">
        <Container className="py-12">
          <h2 className="text-2xl font-bold text-slate-900 text-center mb-8">สิทธิพิเศษสำหรับสมาชิก</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {membershipContent.benefits.map((benefit) => (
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
      </div>

      <Container className="py-12">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-900 text-center mb-8">
            {membershipContent.howToJoin.title}
          </h2>
          <div className="space-y-4">
            {membershipContent.howToJoin.steps.map((step, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-semibold">
                  {index + 1}
                </div>
                <p className="text-slate-600 pt-1">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>

      <div className="bg-slate-900 text-white">
        <Container className="py-12">
          <div className="text-center">
            <h2 className="text-2xl font-bold">พร้อมสมัครสมาชิกแล้วหรือยัง?</h2>
            <p className="mt-2 text-slate-300">เริ่มต้นสะสมแต้มและรับสิทธิประโยชน์วันนี้</p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <Link
                href="/branches"
                className="rounded-xl bg-white px-6 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-100"
              >
                ค้นหาสาขาใกล้บ้าน
              </Link>
              <Link
                href="/contact"
                className="rounded-xl border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20"
              >
                สอบถามเพิ่มเติม
              </Link>
            </div>
          </div>
        </Container>
      </div>
    </>
  );
}

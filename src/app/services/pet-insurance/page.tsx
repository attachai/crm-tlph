import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Container } from "@/components/Container";
import { Card, CardContent } from "@/components/Card";

export const metadata = {
  title: "ประกันภัยสัตว์เลี้ยง",
  description: "ประกันภัยสัตว์เลี้ยงครอบคลุมค่ารักษาพยาบาล ค่าผ่าตัด และค่าใช้จ่ายทางการแพทย์อื่นๆ",
};

const insurancePlans = [
  {
    name: "แผน Basic",
    price: "2,500",
    coverage: "50,000",
    features: [
      "ค่ารักษาพยาบาลจากอุบัติเหตุ",
      "ค่าผ่าตัดฉุกเฉิน",
      "ความคุ้มครองต่อปี 50,000 บาท",
      "ไม่มีค่าลดหย่อน",
    ],
    recommended: false,
  },
  {
    name: "แผน Standard",
    price: "4,500",
    coverage: "100,000",
    features: [
      "ค่ารักษาพยาบาลจากอุบัติเหตุ",
      "ค่ารักษาพยาบาลจากการเจ็บป่วย",
      "ค่าผ่าตัด",
      "ค่ายา และค่าตรวจวินิจฉัย",
      "ความคุ้มครองต่อปี 100,000 บาท",
    ],
    recommended: true,
  },
  {
    name: "แผน Premium",
    price: "7,500",
    coverage: "200,000",
    features: [
      "ค่ารักษาพยาบาลจากอุบัติเหตุ",
      "ค่ารักษาพยาบาลจากการเจ็บป่วย",
      "ค่าผ่าตัดทุกประเภท",
      "ค่ายา และค่าตรวจวินิจฉัย",
      "ค่ากายภาพบำบัด",
      "ค่าพักฟื้นในโรงพยาบาล",
      "ความคุ้มครองต่อปี 200,000 บาท",
    ],
    recommended: false,
  },
];

const benefits = [
  {
    title: "ลดภาระค่าใช้จ่าย",
    description: "ไม่ต้องกังวลเรื่องค่ารักษาพยาบาลที่อาจสูงเมื่อน้องเจ็บป่วย",
    icon: "💰",
  },
  {
    title: "ความอุ่นใจ",
    description: "มั่นใจว่าน้องจะได้รับการรักษาที่ดีที่สุดเมื่อจำเป็น",
    icon: "🛡️",
  },
  {
    title: "เคลมง่าย รวดเร็ว",
    description: "ขั้นตอนการเคลมไม่ยุ่งยาก รับเงินคืนรวดเร็ว",
    icon: "⚡",
  },
  {
    title: "หลายแผนให้เลือก",
    description: "เลือกแผนที่เหมาะสมกับความต้องการและงบประมาณ",
    icon: "📋",
  },
];

const faqs = [
  {
    question: "สัตว์เลี้ยงอายุเท่าไหร่ถึงสมัครได้?",
    answer: "สุนัขและแมวอายุตั้งแต่ 2 เดือน ถึง 7 ปี สามารถสมัครประกันได้",
  },
  {
    question: "ต้องตรวจสุขภาพก่อนสมัครหรือไม่?",
    answer: "แนะนำให้ตรวจสุขภาพเบื้องต้น เพื่อให้การสมัครง่ายและรวดเร็วยิ่งขึ้น",
  },
  {
    question: "ความคุ้มครองเริ่มต้นเมื่อไหร่?",
    answer: "ความคุ้มครองจะเริ่มต้นหลังจากชำระเบี้ยประกันและผ่านระยะรอคอย 30 วัน",
  },
  {
    question: "สามารถเคลมที่โรงพยาบาลอื่นได้หรือไม่?",
    answer: "สามารถเคลมได้ที่โรงพยาบาลสัตว์ทุกแห่งที่มีใบอนุญาต",
  },
];

export default function PetInsurancePage() {
  return (
    <>
      <PageHeader
        title="ประกันภัยสัตว์เลี้ยง"
        subtitle="แทนความห่วงใย… ให้สัตว์เลี้ยงแสนรัก ไม่ต้องกังวล หรือเป็นห่วงพวกเขาอีกต่อไป"
      />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-brand-50 to-white py-12">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                ประกันภัยสำหรับ <span className="text-brand-500">สุนัขและแมว</span>
              </h2>
              <p className="text-slate-600 mb-6">
                ด้วยประกันภัยสำหรับสุนัขและแมว โรงพยาบาลสัตว์ทองหล่อ 
                คุณสามารถมั่นใจได้ว่าสัตว์เลี้ยงแสนรักของคุณจะได้รับการดูแลรักษาที่ดีที่สุด
                โดยไม่ต้องกังวลเรื่องค่าใช้จ่าย
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="tel:02-079-9999"
                  className="inline-flex items-center px-6 py-3 bg-brand-500 text-white font-medium rounded-xl hover:bg-brand-600 transition-colors"
                >
                  สอบถามรายละเอียด 02-079-9999
                </a>
              </div>
            </div>
            <div className="relative aspect-video rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=800&h=600&fit=crop"
                alt="ประกันภัยสัตว์เลี้ยง"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Benefits */}
      <section className="py-16">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
              ทำไมต้องทำประกันสัตว์เลี้ยง?
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit) => (
              <Card key={benefit.title} className="text-center">
                <CardContent className="p-6">
                  <div className="text-4xl mb-4">{benefit.icon}</div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">{benefit.title}</h3>
                  <p className="text-sm text-slate-600">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Insurance Plans */}
      <section className="py-16 bg-slate-50">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
              แผนประกันภัย
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              เลือกแผนที่เหมาะสมกับความต้องการของคุณและสัตว์เลี้ยง
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {insurancePlans.map((plan) => (
              <Card
                key={plan.name}
                className={`relative overflow-hidden ${
                  plan.recommended ? "border-2 border-brand-500 shadow-lg" : ""
                }`}
              >
                {plan.recommended && (
                  <div className="absolute top-0 right-0 bg-brand-500 text-white text-xs font-medium px-3 py-1 rounded-bl-lg">
                    แนะนำ
                  </div>
                )}
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{plan.name}</h3>
                  <div className="mb-4">
                    <span className="text-3xl font-bold text-brand-600">฿{plan.price}</span>
                    <span className="text-slate-500">/ปี</span>
                  </div>
                  <div className="text-sm text-slate-600 mb-4">
                    วงเงินคุ้มครอง <span className="font-semibold">฿{plan.coverage}</span>/ปี
                  </div>
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm text-slate-600">
                        <svg className="w-4 h-4 text-brand-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="tel:02-079-9999"
                    className={`block w-full text-center py-3 rounded-xl font-medium transition-colors ${
                      plan.recommended
                        ? "bg-brand-500 text-white hover:bg-brand-600"
                        : "bg-brand-50 text-brand-600 hover:bg-brand-100"
                    }`}
                  >
                    สมัครเลย
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>

          <p className="text-center text-sm text-slate-500 mt-8">
            * ราคาและความคุ้มครองอาจมีการเปลี่ยนแปลง กรุณาสอบถามรายละเอียดเพิ่มเติม
          </p>
        </Container>
      </section>

      {/* FAQ */}
      <section className="py-16">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
              คำถามที่พบบ่อย
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq) => (
              <Card key={faq.question}>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-slate-900 mb-2">{faq.question}</h3>
                  <p className="text-slate-600 text-sm">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Gallery */}
      <section className="py-16 bg-slate-50">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
              แกลเลอรี่
            </h2>
          </div>

          <div className="grid gap-4 grid-cols-2 md:grid-cols-4">
            {[
              "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=400&fit=crop",
              "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=400&fit=crop",
              "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&h=400&fit=crop",
              "https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=400&h=400&fit=crop",
            ].map((img, idx) => (
              <div key={idx} className="relative aspect-square rounded-xl overflow-hidden">
                <Image
                  src={img}
                  alt={`Gallery ${idx + 1}`}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-16 bg-brand-500">
        <Container>
          <div className="text-center text-white">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              สนใจทำประกันภัยสัตว์เลี้ยง?
            </h2>
            <p className="mb-8 opacity-90">
              สามารถสอบถามรายละเอียดเพิ่มเติมที่ 02-079-9999
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center px-8 py-3 bg-white text-brand-600 font-medium rounded-xl hover:bg-brand-50 transition-colors"
              >
                ติดต่อเรา
              </Link>
              <a
                href="tel:02-079-9999"
                className="inline-flex items-center px-8 py-3 border-2 border-white text-white font-medium rounded-xl hover:bg-white/10 transition-colors"
              >
                โทร 02-079-9999
              </a>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

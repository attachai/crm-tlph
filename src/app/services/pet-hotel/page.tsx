import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Container } from "@/components/Container";
import { Card, CardContent } from "@/components/Card";

export const metadata = {
  title: "ห้องพักสัตว์เลี้ยง",
  description: "บริการห้องพักสัตว์เลี้ยงมาตรฐานโรงพยาบาล ดูแลโดยทีมพยาบาลและสัตวแพทย์ตลอด 24 ชั่วโมง",
};

const roomTypes = [
  {
    name: "ห้องพักมาตรฐาน",
    description: "ห้องพักสะอาด ปลอดภัย เหมาะสำหรับสัตว์เลี้ยงทั่วไป",
    features: ["พื้นที่กว้างขวาง", "อากาศถ่ายเทดี", "ทำความสะอาดทุกวัน"],
    image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&h=600&fit=crop",
  },
  {
    name: "ห้องพักพิเศษ (VIP)",
    description: "ห้องพักส่วนตัว พื้นที่กว้างขวาง พร้อมสิ่งอำนวยความสะดวกครบครัน",
    features: ["ห้องส่วนตัว", "มีกล้องวงจรปิด", "อาหารพิเศษ", "พื้นที่เล่นส่วนตัว"],
    image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=800&h=600&fit=crop",
  },
  {
    name: "ห้องพักสำหรับแมว",
    description: "ห้องพักออกแบบพิเศษสำหรับแมว เงียบสงบ ไม่เครียด",
    features: ["แยกจากสุนัข", "บรรยากาศเงียบสงบ", "มีชั้นปีนป่าย", "ที่หลบซ่อน"],
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800&h=600&fit=crop",
  },
  {
    name: "ห้อง ICU/พักฟื้น",
    description: "ห้องพักสำหรับสัตว์ป่วยที่ต้องการการดูแลพิเศษ",
    features: ["ควบคุมอุณหภูมิ", "ดูแลใกล้ชิด 24 ชม.", "อุปกรณ์การแพทย์พร้อม", "สัตวแพทย์เฝ้าระวัง"],
    image: "https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?w=800&h=600&fit=crop",
  },
];

const services = [
  {
    title: "ดูแลโดยทีมพยาบาลตลอด 24 ชม.",
    description: "ทีมพยาบาลสัตว์ผู้เชี่ยวชาญดูแลสัตว์เลี้ยงของคุณตลอดทั้งวันทั้งคืน",
    icon: "🏥",
  },
  {
    title: "สัตวแพทย์ประจำ",
    description: "มีสัตวแพทย์พร้อมให้การรักษาและดูแลหากมีปัญหาสุขภาพ",
    icon: "👨‍⚕️",
  },
  {
    title: "อาหารคุณภาพ",
    description: "อาหารคุณภาพสูง หรือสามารถนำอาหารมาเองได้",
    icon: "🍖",
  },
  {
    title: "กิจกรรมและการออกกำลังกาย",
    description: "พาน้องออกมาเดินเล่น และทำกิจกรรมตามความเหมาะสม",
    icon: "🎾",
  },
  {
    title: "รายงานประจำวัน",
    description: "ส่งรูปภาพและอัพเดทสถานะน้องให้เจ้าของทุกวัน",
    icon: "📱",
  },
  {
    title: "บริการรับ-ส่ง",
    description: "บริการ Pet Taxi รับส่งถึงบ้าน สะดวกสบาย",
    icon: "🚗",
  },
];

export default function PetHotelPage() {
  return (
    <>
      <PageHeader
        title="ห้องพักสัตว์เลี้ยง"
        subtitle="บริการห้องพักสัตว์เลี้ยงมาตรฐานโรงพยาบาล ดูแลโดยทีมพยาบาลและสัตวแพทย์ตลอด 24 ชั่วโมง"
      />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-brand-50 to-white py-12">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                ฝากน้องไว้กับเรา <span className="text-brand-500">อุ่นใจทุกการเดินทาง</span>
              </h2>
              <p className="text-slate-600 mb-6">
                เมื่อต้องเดินทางไกลหรือมีธุระสำคัญ ไม่ต้องกังวลเรื่องสัตว์เลี้ยง 
                โรงพยาบาลสัตว์ทองหล่อพร้อมดูแลน้องๆ ด้วยมาตรฐานโรงพยาบาล 
                มีทีมพยาบาลและสัตวแพทย์คอยดูแลตลอด 24 ชั่วโมง
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/appointment"
                  className="inline-flex items-center px-6 py-3 bg-brand-500 text-white font-medium rounded-xl hover:bg-brand-600 transition-colors"
                >
                  จองห้องพัก
                </Link>
                <a
                  href="tel:02-079-9999"
                  className="inline-flex items-center px-6 py-3 border border-brand-500 text-brand-600 font-medium rounded-xl hover:bg-brand-50 transition-colors"
                >
                  โทร 02-079-9999
                </a>
              </div>
            </div>
            <div className="relative aspect-video rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&h=600&fit=crop"
                alt="ห้องพักสัตว์เลี้ยง"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Room Types */}
      <section className="py-16">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
              ประเภทห้องพัก
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              เรามีห้องพักหลากหลายประเภทให้เลือก เหมาะสมกับความต้องการและสัตว์เลี้ยงทุกประเภท
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {roomTypes.map((room) => (
              <Card key={room.name} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-48">
                  <Image
                    src={room.image}
                    alt={room.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">{room.name}</h3>
                  <p className="text-slate-600 mb-4">{room.description}</p>
                  <ul className="space-y-2">
                    {room.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-slate-600">
                        <svg className="w-4 h-4 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Services */}
      <section className="py-16 bg-slate-50">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
              บริการของเรา
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              เราใส่ใจทุกรายละเอียดในการดูแลสัตว์เลี้ยงของคุณ
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Card key={service.title} className="text-center">
                <CardContent className="p-6">
                  <div className="text-4xl mb-4">{service.icon}</div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">{service.title}</h3>
                  <p className="text-sm text-slate-600">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Gallery */}
      <section className="py-16">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
              แกลเลอรี่
            </h2>
          </div>

          <div className="grid gap-4 grid-cols-2 md:grid-cols-4">
            {[
              "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=400&fit=crop",
              "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&h=400&fit=crop",
              "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=400&fit=crop",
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
              พร้อมฝากน้องไว้กับเรา?
            </h2>
            <p className="mb-8 opacity-90">
              ติดต่อเราเพื่อสอบถามรายละเอียดและจองห้องพัก
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/appointment"
                className="inline-flex items-center px-8 py-3 bg-white text-brand-600 font-medium rounded-xl hover:bg-brand-50 transition-colors"
              >
                นัดหมาย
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

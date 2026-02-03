export type NavItem = {
  label: string;
  href?: string;
  children?: NavItem[];
};

export const site = {
  name: "โรงพยาบาลสัตว์ทองหล่อ",
  description: "Thonglor Pet Hospital",
  phone: "02-079-9999",
  hq: {
    company: "บริษัท โรงพยาบาลสัตว์ทองหล่อ จำกัด (สำนักงานใหญ่)",
    address: "80 ถนนริมคลองแสนแสบ แขวงบางกะปิ เขตห้วยขวาง กรุงเทพฯ 10310",
    taxId: "0105537041374",
  },
  socials: {
    facebook: "https://www.facebook.com",
    line: "https://lin.ee",
  },
  nav: [
    { label: "หน้าแรก", href: "/" },
    {
      label: "เกี่ยวกับเรา",
      children: [
        { label: "ข้อมูลโรงพยาบาล", href: "/about" },
        { label: "ข่าวสารและกิจกรรม", href: "/news" },
        { label: "ข้อมูลสิทธิประโยชน์", href: "/membership" },
        { label: "รางวัลและการรับรอง", href: "/awards" },
        { label: "ติดต่อเรา", href: "/contact" },
        { label: "ร่วมงานกับเรา", href: "/careers" },
      ],
    },
    {
      label: "ศูนย์และคลินิก",
      children: [
        ...[
        {
                "label": "ศูนย์หัวใจและหลอดเลือด",
                "href": "/centers/cardiovascular-center"
        },
        {
                "label": "ศูนย์วินิจฉัยและผ่าตัดส่องกล้อง",
                "href": "/centers/endoscopic-diagnostic-and-surgical-center"
        },
        {
                "label": "ศูนย์รังสีวินิจฉัยและอัลตร้าซาวด์",
                "href": "/centers/radiation-and-ultrasound-diagnostic-center"
        },
        {
                "label": "ศูนย์โรคตา",
                "href": "/centers/eye-disease-center"
        },
        {
                "label": "ศูนย์โรคผิวหนังและภูมิแพ้",
                "href": "/centers/dermatology-and-allergy-center"
        },
        {
                "label": "ศูนย์สมองระบบประสาทและสันหลัง",
                "href": "/centers/neurological-and-spine-center"
        },
        {
                "label": "Animal Space Clinic",
                "href": "/centers/the-exotique"
        },
        {
                "label": "Telemedicine service",
                "href": "/centers/telemedicine-service"
        },
        {
                "label": "ศูนย์กายภาพบำบัดและเวชศาสตร์ฟื้นฟู",
                "href": "/centers/physiotherapy-and-rehabilitation-center"
        },
        {
                "label": "ศูนย์ศัลยกรรมและวิสัญญี",
                "href": "/centers/surgery-and-anesthesia-center"
        },
        {
                "label": "ศูนย์สัตว์เลี้ยงสูงวัย",
                "href": "/centers/senior-pet-center"
        },
        {
                "label": "คลินิกแมว",
                "href": "/centers/cat-clinic"
        },
        {
                "label": "คลินิกช่องปากและฟัน",
                "href": "/centers/oral-and-dental-clinic"
        },
        {
                "label": "ศูนย์โรคอายุรกรรม",
                "href": "/centers/internal-medicine-center"
        },
        {
                "label": "คลินิกเนื้องอกและมะเร็ง",
                "href": "/centers/oncology-and-cancer-clinic"
        },
        {
                "label": "ศูนย์โรคกระดูกและข้อ",
                "href": "/centers/orthopedic-center"
        },
        {
                "label": "คลินิกรักษาโรคทั่วไป",
                "href": "/centers/general-medicine-clinic"
        },
        {
                "label": "คลินิกฉุกเฉิน-อุบัติเหตุ",
                "href": "/centers/emergency-accident-clinic"
        },
        {
                "label": "คลินิกการแพทย์ทางเลือกและองค์รวม",
                "href": "/centers/alternative-and-holistic-medicine-clinic"
        },
        {
                "label": "คลินิกระบบสืบพันธุ์",
                "href": "/centers/reproductive-and-fertility-clinic"
        },
        {
                "label": "จุดบริการส่งสัตว์เลี้ยงไปต่างประเทศ",
                "href": "/centers/service-center-for-sending-pets-abroad"
        }
]
      ],
    },
    {
      label: "บริการ",
      children: [
        { label: "ค้นหาแพทย์", href: "/services/doctors" },
        { label: "ทำนัดหมาย", href: "/appointment" },
        { label: "แพ็กเกจและโปรโมชั่น", href: "/promotions" },
        {
          label: "เพ็ทแคร์",
          children: [
            { label: "บริการอาบน้ำตัดขน", href: "/services/petcare/grooming-service" },
            { label: "จำหน่ายสินค้าสัตว์เลี้ยง", href: "/services/petcare/petshop-thonglorpet" },
            { label: "สระว่ายน้ำสุนัข", href: "/services/petcare/dog-pool" },
            { label: "เพ็ทพาร์ค", href: "/services/petcare/pets-park" },
            { label: "เพ็ทแท็กซี่", href: "/services/petcare/pets-taxi" },
          ],
        },
        { label: "ห้องพักสัตว์เลี้ยง", href: "/services/pet-hotel" },
        { label: "ประกันภัยสัตว์เลี้ยง", href: "/services/pet-insurance" },
      ],
    },
    {
      label: "สาขา",
      children: [
        { label: "สาขาทั้งหมด", href: "/branches" },
        ...[
        {
                "label": "สาขา พระราม 9 (Head Quarter)",
                "href": "/branches/pethospital-thonglorpet-rama9"
        },
        {
                "label": "สิรินธร-ปิ่นเกล้า",
                "href": "/branches/pethospital-thonglorpet-sirindthorn-pinklao"
        },
        {
                "label": "สาขา รังสิต",
                "href": "/branches/pethospital-thonglorpet-rangsit"
        },
        {
                "label": "สาขา พระราม 2",
                "href": "/branches/pethospital-thonglorpet-rama2"
        },
        {
                "label": "สาขา ศรีนครินทร์",
                "href": "/branches/srinakarin-l-pet-hospital"
        },
        {
                "label": "สาขา พระราม 5",
                "href": "/branches/pethospital-thonglorpet-rama5"
        },
        {
                "label": "สาขา ติวานนท์",
                "href": "/branches/pethospital-thonglorpet-tiwanon"
        },
        {
                "label": "สาขา ประดิษฐ์มนูธรรม",
                "href": "/branches/pethospital-thonglorpet-praditmanutham"
        },
        {
                "label": "สาขา สาทร-นราธิวาส",
                "href": "/branches/pethospital-thonglorpet-sathorn-narathiwas"
        },
        {
                "label": "สาขา รามอินทรา",
                "href": "/branches/pethospital-thonglorpet-raminthra"
        },
        {
                "label": "สาขา สุขุมวิท",
                "href": "/branches/pethospital-thonglorpet-sukhumvit"
        },
        {
                "label": "สาขาอโศก-ประสานมิตร",
                "href": "/branches/pet-hospital-asoke-prasarnmit"
        },
        {
                "label": "สาขา พระราม 6",
                "href": "/branches/pethospital-thonglorpet-rama6"
        },
        {
                "label": "สาขา ประชาชื่น",
                "href": "/branches/pethospital-thonglorpet-prachachuen"
        },
        {
                "label": "เพ็ทเวลเนส เซนเตอร์ (สาขา เซ็นทรัล เฟสติวัล อีสต์วิลล์)",
                "href": "/branches/pethospital-thonglorpet-central-eastville"
        },
        {
                "label": "สาขาเชียงใหม่ แอร์พอร์ต",
                "href": "/branches/pethospital-thonglorpet-chiangmaiairport"
        },
        {
                "label": "สาขา เชียงใหม่",
                "href": "/branches/pethospital-thonglorpet-chiangmai"
        },
        {
                "label": "สาขา พัทยา",
                "href": "/branches/pethospital-thonglorpet-pattaya"
        },
        {
                "label": "สาขา ระยอง",
                "href": "/branches/pethospital-thonglorpet-rayong"
        },
        {
                "label": "สาขา ภูเก็ต",
                "href": "/branches/pethospital-thonglorpet-phuket"
        },
        {
                "label": "ประเทศเวียดนาม",
                "href": "/branches/vnthonglorpet"
        }
]
      ],
    },
    {
      label: "บทความ",
      children: [
        { label: "การรักษาของเรา", href: "/articles/treatment" },
        { label: "บทความ", href: "/articles" },
      ],
    },
  ] satisfies NavItem[],
  policies: [
    { label: "นโยบายการเก็บคุกกี้", href: "/policies/cookies" },
    { label: "นโยบายความเป็นส่วนตัว", href: "/policies/privacy" },
    { label: "กฎและเงื่อนไขการใช้งาน", href: "/policies/terms" },
  ],
};

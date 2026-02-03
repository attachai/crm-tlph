// Types for center detail content
type Slug = string;

type CaseType = {
  title: string;
  description?: string;
  icon?: string;
};

type CareStep = {
  step: number;
  title: string;
  description: string;
  icon?: string;
};

type Treatment = {
  id: string;
  title: string;
  description: string;
  icon?: string;
};

type Highlight = {
  label: string;
  value: string;
  icon?: string;
};

export type CenterDetail = {
  slug: string;
  title: string;
  subtitle?: string;
  heroImage: string;
  intro?: string;
  highlights?: Highlight[];
  caseTypes?: CaseType[];
  careProcess?: CareStep[];
  diagnostics?: string[];
  treatments?: Treatment[];
  gallery?: { image: string; caption: string }[];
  faq?: { question: string; answer: string }[];
};

export const centerDetails: Record<Slug, CenterDetail> = {
  "cardiovascular-center": {
    slug: "cardiovascular-center",
    title: "ศูนย์หัวใจและหลอดเลือด",
    subtitle: "รู้ก่อน รู้เร็ว รักษาได้ทุกระยะ",
    heroImage: "https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?w=1200&h=600&fit=crop",
    intro: "ศูนย์โรคหัวใจและหลอดเลือด โรงพยาบาลสัตว์ทองหล่อ เป็นศูนย์เฉพาะทางที่รวบรวมทีมสัตวแพทย์ผู้เชี่ยวชาญด้านระบบหัวใจและหลอดเลือด พร้อมด้วยเทคโนโลยีทางการแพทย์ที่ทันสมัย เพื่อให้บริการดูแล รักษา และฟื้นฟูสุขภาพหัวใจของสุนัขและแมวแบบครบวงจร รวมถึงเคสฉุกเฉินตลอด 24 ชั่วโมง",
    highlights: [
      { label: "ประสบการณ์", value: "30+ ปี", icon: "🏆" },
      { label: "เคสต่อปี", value: "5,000+", icon: "❤️" },
      { label: "ทีมแพทย์", value: "8 ท่าน", icon: "👨‍⚕️" },
      { label: "เครื่องมือ", value: "ทันสมัย", icon: "🔬" },
    ],
    caseTypes: [
      { title: "โรคลิ้นหัวใจเสื่อม", description: "พบมากในสุนัขพันธุ์เล็กเมื่อมีอายุมากขึ้น", icon: "💔" },
      { title: "โรคกล้ามเนื้อหัวใจผิดปกติ", description: "กล้ามเนื้อหัวใจหนาตัวในแมว หรือขยายใหญ่ในสุนัข", icon: "🫀" },
      { title: "ความผิดปกติแต่กำเนิด", description: "เช่น PDA หรือผนังกั้นห้องหัวใจรั่ว", icon: "🩺" },
      { title: "ภาวะหัวใจล้มเหลว", description: "การจัดการภาวะน้ำท่วมปอดและช่วยชีวิตในกรณีวิกฤต", icon: "⚠️" },
      { title: "หัวใจเต้นผิดจังหวะ", description: "การวินิจฉัยและคุมจังหวะการเต้นของหัวใจ", icon: "📈" },
      { title: "โรคพยาธิหนอนหัวใจ", description: "การรักษาและประเมินความเสียหายจากพยาธิ", icon: "🐛" },
    ],
    careProcess: [
      { step: 1, title: "ซักประวัติ", description: "สอบถามอาการและประวัติสุขภาพโดยละเอียด", icon: "📋" },
      { step: 2, title: "ตรวจร่างกาย", description: "ตรวจฟังหัวใจและประเมินสภาพทั่วไป", icon: "🩺" },
      { step: 3, title: "ตรวจวินิจฉัย", description: "ใช้เครื่องมือทันสมัยเพื่อวินิจฉัยที่แม่นยำ", icon: "🔬" },
      { step: 4, title: "วางแผนการรักษา", description: "ออกแบบแผนการรักษาเฉพาะบุคคล", icon: "📝" },
      { step: 5, title: "ติดตามผล", description: "นัดติดตามอาการและปรับการรักษา", icon: "📊" },
    ],
    diagnostics: [
      "การตรวจคลื่นไฟฟ้าหัวใจ (ECG)",
      "การอัลตราซาวด์หัวใจ (Echocardiography)",
      "การเอกซเรย์ช่องอก (Chest X-ray)",
      "การวัดความดันโลหิต (Blood Pressure Monitoring)",
      "การตรวจเลือด NT-proBNP",
    ],
    treatments: [
      { id: "t1", title: "การรักษาด้วยยา", description: "ใช้ยาควบคุมอาการและชะลอการดำเนินของโรค", icon: "💊" },
      { id: "t2", title: "การผ่าตัดหัวใจ", description: "ผ่าตัดแก้ไขความผิดปกติของหัวใจ", icon: "🏥" },
      { id: "t3", title: "การใส่เครื่องกระตุ้นหัวใจ", description: "สำหรับภาวะหัวใจเต้นช้าผิดปกติ", icon: "⚡" },
      { id: "t4", title: "การดูแลแบบประคับประคอง", description: "เพิ่มคุณภาพชีวิตในระยะท้าย", icon: "🤲" },
    ],
    faq: [
      { question: "สัตว์เลี้ยงมีอาการอย่างไรที่ควรพบแพทย์โรคหัวใจ?", answer: "อาการที่ควรสังเกต ได้แก่ หายใจลำบาก ไอบ่อย เหนื่อยง่าย ลิ้นเปลี่ยนสี หรือหมดสติ" },
      { question: "การตรวจหัวใจใช้เวลานานแค่ไหน?", answer: "การตรวจอัลตราซาวด์หัวใจใช้เวลาประมาณ 30-45 นาที โดยไม่ต้องวางยาสลบ" },
    ],
  },
  "eye-disease-center": {
    slug: "eye-disease-center",
    title: "ศูนย์โรคตา",
    subtitle: "ดูแลดวงตาสัตว์เลี้ยงอย่างครบวงจร",
    heroImage: "https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?w=1200&h=600&fit=crop",
    intro: "ศูนย์โรคตาโรงพยาบาลสัตว์ทองหล่อ ให้บริการตรวจวินิจฉัยและรักษาโรคตาทุกชนิดในสัตว์เลี้ยง ด้วยเครื่องมือจักษุวิทยาที่ทันสมัยและทีมสัตวแพทย์เฉพาะทางที่มีประสบการณ์",
    highlights: [
      { label: "ประสบการณ์", value: "25+ ปี", icon: "🏆" },
      { label: "เคสต่อปี", value: "3,000+", icon: "👁️" },
      { label: "ทีมแพทย์", value: "5 ท่าน", icon: "👨‍⚕️" },
      { label: "ผ่าตัดต้อกระจก", value: "500+", icon: "✨" },
    ],
    caseTypes: [
      { title: "โรคต้อกระจก", description: "เลนส์ตาขุ่น ทำให้มองไม่ชัดหรือตาบอด", icon: "👁️" },
      { title: "โรคต้อหิน", description: "ความดันลูกตาสูง อาจทำให้ตาบอดถาวร", icon: "⚠️" },
      { title: "แผลที่กระจกตา", description: "เกิดจากการบาดเจ็บหรือติดเชื้อ", icon: "🩹" },
      { title: "โรคจอประสาทตา", description: "จอประสาทตาลอกหรือเสื่อม", icon: "🔍" },
      { title: "ตาแห้ง", description: "การผลิตน้ำตาลดลง ทำให้ระคายเคืองตา", icon: "💧" },
      { title: "เปลือกตาผิดปกติ", description: "เปลือกตาม้วนเข้าหรือออก ขนตาทิ่มตา", icon: "👀" },
    ],
    careProcess: [
      { step: 1, title: "ตรวจสายตา", description: "ทดสอบการมองเห็นและการตอบสนองต่อแสง", icon: "🔦" },
      { step: 2, title: "ตรวจด้วยกล้อง", description: "ใช้ Slit Lamp ตรวจส่วนหน้าลูกตา", icon: "🔬" },
      { step: 3, title: "วัดความดันตา", description: "ตรวจหาภาวะต้อหิน", icon: "📊" },
      { step: 4, title: "ตรวจจอประสาทตา", description: "ดูสภาพจอประสาทตาและหลอดเลือด", icon: "👁️" },
      { step: 5, title: "วางแผนรักษา", description: "ออกแบบการรักษาที่เหมาะสม", icon: "📝" },
    ],
    diagnostics: [
      "การตรวจด้วย Slit Lamp",
      "การวัดความดันลูกตา (Tonometry)",
      "การส่องตรวจจอประสาทตา (Fundoscopy)",
      "การย้อมสีกระจกตา (Fluorescein Staining)",
      "การตรวจน้ำตา (Schirmer Tear Test)",
    ],
    treatments: [
      { id: "t1", title: "ผ่าตัดต้อกระจก", description: "เปลี่ยนเลนส์ตาเทียมเพื่อคืนการมองเห็น", icon: "🏥" },
      { id: "t2", title: "รักษาต้อหิน", description: "ลดความดันตาด้วยยาหรือผ่าตัด", icon: "💊" },
      { id: "t3", title: "รักษาแผลกระจกตา", description: "ใช้ยาและปิดแผลให้หายเร็ว", icon: "🩹" },
      { id: "t4", title: "ผ่าตัดเปลือกตา", description: "แก้ไขความผิดปกติของเปลือกตา", icon: "✂️" },
    ],
    faq: [
      { question: "สัตว์เลี้ยงสามารถผ่าตัดต้อกระจกได้หรือไม่?", answer: "ได้ครับ การผ่าตัดต้อกระจกในสัตว์เลี้ยงมีอัตราความสำเร็จสูงกว่า 90% ด้วยเทคนิคที่ทันสมัย" },
      { question: "ตาแดงในสัตว์เลี้ยงอันตรายไหม?", answer: "ตาแดงอาจเป็นอาการของหลายโรค ควรพบแพทย์เพื่อตรวจวินิจฉัยหาสาเหตุที่แท้จริง" },
    ],
  },
  "dermatology-and-allergy-center": {
    slug: "dermatology-and-allergy-center",
    title: "ศูนย์โรคผิวหนังและภูมิแพ้",
    subtitle: "หมดปัญหาคัน ผื่น ขนร่วง",
    heroImage: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=1200&h=600&fit=crop",
    intro: "ศูนย์โรคผิวหนังและภูมิแพ้ โรงพยาบาลสัตว์ทองหล่อ เชี่ยวชาญในการวินิจฉัยและรักษาปัญหาผิวหนังทุกชนิด ไม่ว่าจะเป็นการแพ้ ติดเชื้อ หรือโรคผิวหนังเรื้อรัง",
    highlights: [
      { label: "ประสบการณ์", value: "20+ ปี", icon: "🏆" },
      { label: "เคสต่อปี", value: "8,000+", icon: "🐕" },
      { label: "ทีมแพทย์", value: "6 ท่าน", icon: "👨‍⚕️" },
      { label: "ทดสอบภูมิแพ้", value: "1,000+", icon: "🔬" },
    ],
    caseTypes: [
      { title: "โรคภูมิแพ้ผิวหนัง", description: "แพ้อาหาร แพ้สิ่งแวดล้อม ทำให้คันและผื่น", icon: "🌿" },
      { title: "โรคผิวหนังติดเชื้อ", description: "ติดเชื้อแบคทีเรีย เชื้อรา หรือยีสต์", icon: "🦠" },
      { title: "เห็บหมัด", description: "ปรสิตภายนอกที่ทำให้คันและระคายเคือง", icon: "🐛" },
      { title: "โรคขี้เรื้อน", description: "เกิดจากไรที่อาศัยอยู่ในผิวหนัง", icon: "🔍" },
      { title: "โรคต่อมไขมันอักเสบ", description: "ผิวมันเกินไปหรือแห้งเกินไป", icon: "💧" },
      { title: "ขนร่วงผิดปกติ", description: "ขนร่วงเป็นหย่อมหรือทั่วตัว", icon: "🐾" },
    ],
    careProcess: [
      { step: 1, title: "ซักประวัติ", description: "สอบถามอาการ อาหาร และสิ่งแวดล้อม", icon: "📋" },
      { step: 2, title: "ตรวจผิวหนัง", description: "ดูลักษณะรอยโรคและการกระจาย", icon: "🔍" },
      { step: 3, title: "เก็บตัวอย่าง", description: "ขูดผิวหนัง ถอนขน เพาะเชื้อ", icon: "🧪" },
      { step: 4, title: "ทดสอบภูมิแพ้", description: "หาสาเหตุการแพ้ที่แท้จริง", icon: "💉" },
      { step: 5, title: "วางแผนรักษา", description: "รักษาต้นเหตุและควบคุมอาการ", icon: "📝" },
    ],
    diagnostics: [
      "การขูดผิวหนัง (Skin Scraping)",
      "การเพาะเชื้อ (Culture)",
      "การทดสอบภูมิแพ้ผิวหนัง (Intradermal Skin Test)",
      "การทดสอบภูมิแพ้ทางเลือด (Serum Allergy Test)",
      "การตรวจชิ้นเนื้อ (Skin Biopsy)",
    ],
    treatments: [
      { id: "t1", title: "การรักษาด้วยยา", description: "ยาแก้แพ้ ยาฆ่าเชื้อ ยาสเตียรอยด์", icon: "💊" },
      { id: "t2", title: "อิมมูโนเธอราพี", description: "ฉีดวัคซีนภูมิแพ้เฉพาะบุคคล", icon: "💉" },
      { id: "t3", title: "การอาบน้ำรักษา", description: "ใช้แชมพูยาและครีมรักษา", icon: "🛁" },
      { id: "t4", title: "การปรับอาหาร", description: "อาหาร Hypoallergenic", icon: "🍖" },
    ],
    faq: [
      { question: "สัตว์เลี้ยงคันมากควรทำอย่างไร?", answer: "ควรพาพบแพทย์เพื่อหาสาเหตุ อาจเกิดจากการแพ้ ติดเชื้อ หรือปรสิต การรักษาที่ถูกต้องจะช่วยบรรเทาอาการได้" },
    ],
  },
  "neurological-and-spine-center": {
    slug: "neurological-and-spine-center",
    title: "ศูนย์สมองระบบประสาทและสันหลัง",
    subtitle: "รักษาโรคระบบประสาทด้วยเทคโนโลยีล้ำสมัย",
    heroImage: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=1200&h=600&fit=crop",
    intro: "ศูนย์สมองระบบประสาทและสันหลัง โรงพยาบาลสัตว์ทองหล่อ ให้บริการวินิจฉัยและรักษาโรคที่เกี่ยวกับสมอง ไขสันหลัง และเส้นประสาท ด้วยเครื่อง MRI และ CT Scan ที่ทันสมัย",
    highlights: [
      { label: "ประสบการณ์", value: "20+ ปี", icon: "🏆" },
      { label: "ผ่าตัดสันหลัง", value: "500+", icon: "🏥" },
      { label: "ทีมแพทย์", value: "4 ท่าน", icon: "👨‍⚕️" },
      { label: "เครื่อง MRI", value: "พร้อมบริการ", icon: "🔬" },
    ],
    caseTypes: [
      { title: "หมอนรองกระดูกเคลื่อน", description: "IVDD ที่ทำให้เจ็บปวดและเป็นอัมพาต", icon: "🦴" },
      { title: "โรคลมชัก", description: "อาการชักจากสาเหตุต่างๆ", icon: "⚡" },
      { title: "เนื้องอกสมอง", description: "ก้อนเนื้อในสมองหรือไขสันหลัง", icon: "🔍" },
      { title: "โรคสมองอักเสบ", description: "การติดเชื้อหรืออักเสบในสมอง", icon: "🧠" },
      { title: "โรคกล้ามเนื้ออ่อนแรง", description: "Myasthenia Gravis", icon: "💪" },
      { title: "อัมพาตใบหน้า", description: "เส้นประสาทใบหน้าผิดปกติ", icon: "😐" },
    ],
    careProcess: [
      { step: 1, title: "ตรวจประสาท", description: "ทดสอบ Reflex และการตอบสนอง", icon: "🔍" },
      { step: 2, title: "ภาพวินิจฉัย", description: "MRI หรือ CT Scan", icon: "📷" },
      { step: 3, title: "วิเคราะห์น้ำไขสันหลัง", description: "เจาะน้ำไขสันหลังเพื่อตรวจ", icon: "🧪" },
      { step: 4, title: "วางแผนรักษา", description: "ยาหรือผ่าตัดตามความเหมาะสม", icon: "📝" },
      { step: 5, title: "กายภาพบำบัด", description: "ฟื้นฟูหลังการรักษา", icon: "🏃" },
    ],
    diagnostics: [
      "การตรวจ MRI",
      "การตรวจ CT Scan",
      "การเจาะน้ำไขสันหลัง (CSF Analysis)",
      "การตรวจคลื่นไฟฟ้ากล้ามเนื้อ (EMG)",
      "การตรวจเลือดหาสาเหตุ",
    ],
    treatments: [
      { id: "t1", title: "ผ่าตัดสันหลัง", description: "แก้ไขหมอนรองกระดูกเคลื่อน", icon: "🏥" },
      { id: "t2", title: "ยาควบคุมอาการชัก", description: "ยากันชักเพื่อควบคุมโรคลมชัก", icon: "💊" },
      { id: "t3", title: "เคมีบำบัด", description: "สำหรับเนื้องอกบางชนิด", icon: "💉" },
      { id: "t4", title: "กายภาพบำบัด", description: "ฟื้นฟูการเคลื่อนไหว", icon: "🏃" },
    ],
    faq: [
      { question: "สุนัขขาหลังอ่อนแรงกะทันหันควรทำอย่างไร?", answer: "นี่เป็นสัญญาณฉุกเฉิน ควรพาพบแพทย์ทันที อาจเกิดจากหมอนรองกระดูกเคลื่อนกดทับเส้นประสาท" },
    ],
  },
  "surgery-and-anesthesia-center": {
    slug: "surgery-and-anesthesia-center",
    title: "ศูนย์ศัลยกรรมและวิสัญญี",
    subtitle: "ผ่าตัดปลอดภัย ด้วยทีมเชี่ยวชาญ",
    heroImage: "https://images.unsplash.com/photo-1612531386530-97286d97c2d2?w=1200&h=600&fit=crop",
    intro: "ศูนย์ศัลยกรรมและวิสัญญี โรงพยาบาลสัตว์ทองหล่อ ให้บริการผ่าตัดทุกประเภทด้วยทีมศัลยแพทย์และวิสัญญีแพทย์ที่มีประสบการณ์ พร้อมห้องผ่าตัดมาตรฐานสากล",
    highlights: [
      { label: "ผ่าตัดต่อปี", value: "10,000+", icon: "🏥" },
      { label: "ห้องผ่าตัด", value: "8 ห้อง", icon: "🚪" },
      { label: "ทีมแพทย์", value: "12 ท่าน", icon: "👨‍⚕️" },
      { label: "อัตราปลอดภัย", value: "99.9%", icon: "✅" },
    ],
    caseTypes: [
      { title: "ผ่าตัดทำหมัน", description: "ทำหมันสุนัขและแมว", icon: "✂️" },
      { title: "ผ่าตัดเนื้องอก", description: "ตัดก้อนเนื้อและชิ้นเนื้อส่งตรวจ", icon: "🔬" },
      { title: "ผ่าตัดช่องท้อง", description: "กระเพาะ ลำไส้ ม้าม ตับ", icon: "🏥" },
      { title: "ผ่าตัดกระดูก", description: "รักษากระดูกหักและข้อเสื่อม", icon: "🦴" },
      { title: "ผ่าตัดฉุกเฉิน", description: "ผ่าตัดด่วน 24 ชั่วโมง", icon: "🚨" },
      { title: "ผ่าตัดส่องกล้อง", description: "แผลเล็ก ฟื้นตัวเร็ว", icon: "🔍" },
    ],
    careProcess: [
      { step: 1, title: "ประเมินก่อนผ่าตัด", description: "ตรวจเลือดและสุขภาพทั่วไป", icon: "📋" },
      { step: 2, title: "วางยาสลบ", description: "โดยวิสัญญีแพทย์เฉพาะทาง", icon: "💉" },
      { step: 3, title: "ผ่าตัด", description: "ดำเนินการโดยศัลยแพทย์", icon: "🏥" },
      { step: 4, title: "พักฟื้น", description: "ดูแลอย่างใกล้ชิดหลังผ่าตัด", icon: "🛏️" },
      { step: 5, title: "ติดตามผล", description: "นัดตรวจและตัดไหม", icon: "📊" },
    ],
    diagnostics: [
      "การตรวจเลือดก่อนผ่าตัด",
      "การเอกซเรย์",
      "การอัลตราซาวด์",
      "การตรวจคลื่นไฟฟ้าหัวใจ",
      "การตรวจชิ้นเนื้อ",
    ],
    treatments: [
      { id: "t1", title: "ผ่าตัดทั่วไป", description: "ทำหมัน ตัดเนื้องอก", icon: "✂️" },
      { id: "t2", title: "ผ่าตัดกระดูก", description: "ดามกระดูก ใส่เหล็ก", icon: "🦴" },
      { id: "t3", title: "ผ่าตัดส่องกล้อง", description: "Laparoscopic Surgery", icon: "🔍" },
      { id: "t4", title: "ผ่าตัดฉุกเฉิน", description: "พร้อมบริการ 24 ชม.", icon: "🚨" },
    ],
    faq: [
      { question: "สัตว์เลี้ยงต้องงดอาหารก่อนผ่าตัดกี่ชั่วโมง?", answer: "แนะนำให้งดอาหาร 8-12 ชั่วโมง และงดน้ำ 4-6 ชั่วโมงก่อนผ่าตัด" },
    ],
  },
  "endoscopic-diagnostic-and-surgical-center": {
    slug: "endoscopic-diagnostic-and-surgical-center",
    title: "ศูนย์วินิจฉัยและผ่าตัดส่องกล้อง",
    subtitle: "แผลเล็ก ฟื้นตัวเร็ว ปลอดภัยสูง",
    heroImage: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=1200&h=600&fit=crop",
    intro: "ศูนย์วินิจฉัยและผ่าตัดส่องกล้อง โรงพยาบาลสัตว์ทองหล่อ ให้บริการตรวจวินิจฉัยและผ่าตัดด้วยเทคนิคส่องกล้อง ลดความเจ็บปวด ฟื้นตัวเร็ว แผลเล็ก",
    highlights: [
      { label: "ประสบการณ์", value: "15+ ปี", icon: "🏆" },
      { label: "เคสต่อปี", value: "2,000+", icon: "🔬" },
      { label: "ทีมแพทย์", value: "4 ท่าน", icon: "👨‍⚕️" },
      { label: "เครื่องมือ", value: "ทันสมัย", icon: "✨" },
    ],
    caseTypes: [
      { title: "ส่องกล้องทางเดินอาหาร", description: "ตรวจกระเพาะ ลำไส้ หาสาเหตุอาเจียน", icon: "🔍" },
      { title: "ส่องกล้องทางเดินหายใจ", description: "ตรวจหลอดลม ปอด หาสาเหตุไอ", icon: "🫁" },
      { title: "ส่องกล้องกระเพาะปัสสาวะ", description: "ตรวจและเก็บนิ่ว", icon: "💧" },
      { title: "ส่องกล้องช่องท้อง", description: "ผ่าตัดแผลเล็ก ฟื้นตัวเร็ว", icon: "🏥" },
      { title: "ส่องกล้องหู", description: "ตรวจและรักษาโรคหู", icon: "👂" },
      { title: "ส่องกล้องโพรงจมูก", description: "หาสิ่งแปลกปลอมหรือเนื้องอก", icon: "👃" },
    ],
    careProcess: [
      { step: 1, title: "ประเมินอาการ", description: "ซักประวัติและตรวจร่างกาย", icon: "📋" },
      { step: 2, title: "เตรียมตัว", description: "งดอาหารและเตรียมลำไส้", icon: "🍽️" },
      { step: 3, title: "ส่องกล้อง", description: "ตรวจหรือผ่าตัดด้วยกล้อง", icon: "🔬" },
      { step: 4, title: "พักฟื้น", description: "ดูแลหลังหัตถการ", icon: "🛏️" },
      { step: 5, title: "ติดตามผล", description: "นัดตรวจและรายงานผล", icon: "📊" },
    ],
    diagnostics: [
      "การส่องกล้องทางเดินอาหาร (Gastroscopy/Colonoscopy)",
      "การส่องกล้องทางเดินหายใจ (Bronchoscopy)",
      "การส่องกล้องกระเพาะปัสสาวะ (Cystoscopy)",
      "การส่องกล้องช่องท้อง (Laparoscopy)",
      "การตัดชิ้นเนื้อผ่านกล้อง (Endoscopic Biopsy)",
    ],
    treatments: [
      { id: "t1", title: "เก็บสิ่งแปลกปลอม", description: "นำของที่กลืนออกโดยไม่ต้องผ่าตัดเปิด", icon: "🪝" },
      { id: "t2", title: "ผ่าตัดทำหมันส่องกล้อง", description: "แผลเล็ก ฟื้นตัวเร็ว", icon: "✂️" },
      { id: "t3", title: "เก็บนิ่ว", description: "นำนิ่วออกผ่านกล้อง", icon: "💎" },
      { id: "t4", title: "ตัดชิ้นเนื้อ", description: "เก็บตัวอย่างส่งตรวจ", icon: "🔬" },
    ],
    faq: [
      { question: "การส่องกล้องต้องวางยาสลบหรือไม่?", answer: "ใช่ครับ สัตว์เลี้ยงจะได้รับการวางยาสลบเพื่อความปลอดภัยและไม่เจ็บปวด" },
    ],
  },
  "radiation-and-ultrasound-diagnostic-center": {
    slug: "radiation-and-ultrasound-diagnostic-center",
    title: "ศูนย์รังสีวินิจฉัยและอัลตร้าซาวด์",
    subtitle: "วินิจฉัยแม่นยำด้วยเทคโนโลยีล้ำสมัย",
    heroImage: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=1200&h=600&fit=crop",
    intro: "ศูนย์รังสีวินิจฉัยและอัลตร้าซาวด์ โรงพยาบาลสัตว์ทองหล่อ ให้บริการตรวจวินิจฉัยด้วยรังสี X-ray, CT Scan, MRI และอัลตร้าซาวด์ ด้วยเครื่องมือที่ทันสมัย",
    highlights: [
      { label: "ประสบการณ์", value: "25+ ปี", icon: "🏆" },
      { label: "เคสต่อปี", value: "15,000+", icon: "📷" },
      { label: "ทีมแพทย์", value: "6 ท่าน", icon: "👨‍⚕️" },
      { label: "เครื่อง CT/MRI", value: "พร้อมบริการ", icon: "🔬" },
    ],
    caseTypes: [
      { title: "X-ray ดิจิตอล", description: "ตรวจกระดูก ปอด หัวใจ ช่องท้อง", icon: "📷" },
      { title: "อัลตร้าซาวด์", description: "ตรวจอวัยวะภายใน หัวใจ ตั้งครรภ์", icon: "🔊" },
      { title: "CT Scan", description: "ภาพตัดขวาง 3 มิติ รายละเอียดสูง", icon: "🖥️" },
      { title: "MRI", description: "ตรวจสมอง ไขสันหลัง เนื้อเยื่ออ่อน", icon: "🧲" },
      { title: "Fluoroscopy", description: "ดูการเคลื่อนไหวแบบ Real-time", icon: "🎬" },
      { title: "Contrast Study", description: "ตรวจด้วยสารทึบรังสี", icon: "💉" },
    ],
    careProcess: [
      { step: 1, title: "รับเรื่อง", description: "รับ Request จากแพทย์เจ้าของไข้", icon: "📋" },
      { step: 2, title: "เตรียมตัว", description: "เตรียมสัตว์เลี้ยงตามความจำเป็น", icon: "🐕" },
      { step: 3, title: "ถ่ายภาพ", description: "ดำเนินการโดยทีมรังสีเทคนิค", icon: "📷" },
      { step: 4, title: "อ่านผล", description: "รังสีแพทย์อ่านและรายงานผล", icon: "🔍" },
      { step: 5, title: "ส่งผล", description: "รายงานผลให้แพทย์เจ้าของไข้", icon: "📊" },
    ],
    diagnostics: [
      "Digital X-ray",
      "อัลตราซาวด์ (Ultrasound)",
      "CT Scan 64 Slice",
      "MRI 1.5 Tesla",
      "Fluoroscopy",
    ],
    treatments: [
      { id: "t1", title: "X-ray ฉุกเฉิน", description: "พร้อมบริการ 24 ชม.", icon: "🚨" },
      { id: "t2", title: "อัลตราซาวด์หัวใจ", description: "ตรวจโครงสร้างและการทำงาน", icon: "❤️" },
      { id: "t3", title: "CT/MRI วางแผนผ่าตัด", description: "ภาพ 3 มิติสำหรับศัลยแพทย์", icon: "🏥" },
      { id: "t4", title: "เจาะชิ้นเนื้อนำทางด้วยภาพ", description: "แม่นยำและปลอดภัย", icon: "🎯" },
    ],
    faq: [
      { question: "สัตว์เลี้ยงต้องวางยาสลบเมื่อตรวจหรือไม่?", answer: "ขึ้นอยู่กับประเภทการตรวจ X-ray และอัลตราซาวด์ส่วนใหญ่ไม่ต้อง แต่ CT/MRI ต้องวางยาสลบ" },
    ],
  },
  "the-exotique": {
    slug: "the-exotique",
    title: "Animal Space Clinic",
    subtitle: "ดูแลสัตว์พิเศษอย่างเชี่ยวชาญ",
    heroImage: "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=1200&h=600&fit=crop",
    intro: "Animal Space Clinic คลินิกสำหรับสัตว์พิเศษ เช่น กระต่าย นก สัตว์เลื้อยคลาน และสัตว์แปลก ด้วยทีมสัตวแพทย์ที่มีความเชี่ยวชาญเฉพาะทาง",
    highlights: [
      { label: "ประสบการณ์", value: "15+ ปี", icon: "🏆" },
      { label: "สัตว์หลากชนิด", value: "50+", icon: "🦜" },
      { label: "ทีมแพทย์", value: "4 ท่าน", icon: "👨‍⚕️" },
      { label: "อุปกรณ์พิเศษ", value: "ครบครัน", icon: "🔬" },
    ],
    caseTypes: [
      { title: "กระต่าย", description: "ฟันยาว ลำไส้อืด โรคผิวหนัง", icon: "🐰" },
      { title: "นกและสัตว์ปีก", description: "ขนร่วง ท้องเสีย ปัญหาระบบหายใจ", icon: "🦜" },
      { title: "สัตว์เลื้อยคลาน", description: "เต่า งู กิ้งก่า จระเข้", icon: "🦎" },
      { title: "สัตว์ฟันแทะ", description: "แฮมสเตอร์ หนูตะเภา ชินชิล่า", icon: "🐹" },
      { title: "เฟอร์เรท", description: "โรคต่อมหมวกไต เนื้องอก", icon: "🦡" },
      { title: "สัตว์แปลกอื่นๆ", description: "เม่น ชูการ์ไกลเดอร์", icon: "🦔" },
    ],
    careProcess: [
      { step: 1, title: "ซักประวัติ", description: "สอบถามอาหาร สิ่งแวดล้อม อาการ", icon: "📋" },
      { step: 2, title: "ตรวจร่างกาย", description: "ตรวจอย่างละเอียดตามชนิดสัตว์", icon: "🔍" },
      { step: 3, title: "ตรวจวินิจฉัย", description: "เลือด X-ray อัลตราซาวด์", icon: "🔬" },
      { step: 4, title: "รักษา", description: "ให้การรักษาเฉพาะทาง", icon: "💊" },
      { step: 5, title: "ให้คำแนะนำ", description: "การเลี้ยงดูที่ถูกต้อง", icon: "📝" },
    ],
    diagnostics: [
      "การตรวจเลือดสำหรับสัตว์พิเศษ",
      "X-ray ขนาดเล็ก",
      "อัลตราซาวด์",
      "การตรวจอุจจาระ",
      "การเพาะเชื้อ",
    ],
    treatments: [
      { id: "t1", title: "ตัดแต่งฟัน", description: "สำหรับกระต่ายและสัตว์ฟันแทะ", icon: "🦷" },
      { id: "t2", title: "ผ่าตัดสัตว์พิเศษ", description: "ด้วยเครื่องมือเฉพาะทาง", icon: "🏥" },
      { id: "t3", title: "รักษาโรคผิวหนัง", description: "เชื้อรา ไร ปรสิต", icon: "🩹" },
      { id: "t4", title: "ดูแลสัตว์ป่วยหนัก", description: "ICU สำหรับสัตว์พิเศษ", icon: "🚨" },
    ],
    faq: [
      { question: "คลินิกรับดูแลสัตว์ชนิดใดบ้าง?", answer: "เรารับดูแลกระต่าย นก สัตว์เลื้อยคลาน สัตว์ฟันแทะ เฟอร์เรท และสัตว์แปลกอื่นๆ" },
    ],
  },
  "telemedicine-service": {
    slug: "telemedicine-service",
    title: "Telemedicine Service",
    subtitle: "ปรึกษาแพทย์ออนไลน์ สะดวก รวดเร็ว",
    heroImage: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1200&h=600&fit=crop",
    intro: "บริการปรึกษาสัตวแพทย์ออนไลน์ สะดวก รวดเร็ว ไม่ต้องเดินทาง เหมาะสำหรับการติดตามอาการหรือปรึกษาเบื้องต้น",
    highlights: [
      { label: "พร้อมบริการ", value: "24 ชม.", icon: "⏰" },
      { label: "เคสต่อเดือน", value: "500+", icon: "💬" },
      { label: "ทีมแพทย์", value: "10+ ท่าน", icon: "👨‍⚕️" },
      { label: "ความพึงพอใจ", value: "98%", icon: "⭐" },
    ],
    caseTypes: [
      { title: "ปรึกษาอาการเบื้องต้น", description: "สอบถามอาการก่อนพบแพทย์", icon: "💬" },
      { title: "ติดตามการรักษา", description: "ติดตามผลหลังพบแพทย์", icon: "📊" },
      { title: "คำแนะนำการเลี้ยงดู", description: "อาหาร การดูแล วัคซีน", icon: "📝" },
      { title: "อ่านผลแล็บ", description: "อธิบายผลตรวจเลือด", icon: "🔬" },
      { title: "ขอใบสั่งยา", description: "ต่อยาสำหรับโรคเรื้อรัง", icon: "💊" },
      { title: "Second Opinion", description: "ขอความเห็นจากผู้เชี่ยวชาญ", icon: "🩺" },
    ],
    careProcess: [
      { step: 1, title: "ลงทะเบียน", description: "สมัครผ่าน App หรือ Website", icon: "📱" },
      { step: 2, title: "เลือกแพทย์", description: "เลือกแพทย์ตามความเชี่ยวชาญ", icon: "👨‍⚕️" },
      { step: 3, title: "นัดหมาย", description: "เลือกวันเวลาที่สะดวก", icon: "📅" },
      { step: 4, title: "Video Call", description: "พูดคุยกับแพทย์ผ่านวิดีโอ", icon: "📹" },
      { step: 5, title: "รับคำแนะนำ", description: "รับใบสั่งยาหรือนัดพบ", icon: "📋" },
    ],
    diagnostics: [
      "การประเมินอาการผ่านวิดีโอ",
      "การอ่านผลแล็บออนไลน์",
      "การดูภาพถ่ายอาการ",
    ],
    treatments: [
      { id: "t1", title: "ให้คำปรึกษา", description: "คำแนะนำจากผู้เชี่ยวชาญ", icon: "💬" },
      { id: "t2", title: "ออกใบสั่งยา", description: "สั่งยาและจัดส่งถึงบ้าน", icon: "💊" },
      { id: "t3", title: "นัดพบแพทย์", description: "นัดหมายที่โรงพยาบาล", icon: "🏥" },
      { id: "t4", title: "ส่งต่อผู้เชี่ยวชาญ", description: "แนะนำแพทย์เฉพาะทาง", icon: "👨‍⚕️" },
    ],
    faq: [
      { question: "Telemedicine เหมาะกับกรณีใดบ้าง?", answer: "เหมาะสำหรับปรึกษาเบื้องต้น ติดตามการรักษา หรือต่อยา ไม่เหมาะสำหรับกรณีฉุกเฉิน" },
    ],
  },
  "physiotherapy-and-rehabilitation-center": {
    slug: "physiotherapy-and-rehabilitation-center",
    title: "ศูนย์กายภาพบำบัดและเวชศาสตร์ฟื้นฟู",
    subtitle: "ฟื้นฟูสมรรถภาพ คืนความแข็งแรง",
    heroImage: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=1200&h=600&fit=crop",
    intro: "ศูนย์กายภาพบำบัดและเวชศาสตร์ฟื้นฟู โรงพยาบาลสัตว์ทองหล่อ ให้บริการฟื้นฟูสมรรถภาพสำหรับสัตว์เลี้ยงหลังการผ่าตัด บาดเจ็บ หรือโรคเรื้อรัง",
    highlights: [
      { label: "ประสบการณ์", value: "10+ ปี", icon: "🏆" },
      { label: "เคสต่อปี", value: "1,500+", icon: "🏃" },
      { label: "ทีมแพทย์", value: "4 ท่าน", icon: "👨‍⚕️" },
      { label: "สระว่ายน้ำ", value: "พร้อมบริการ", icon: "🏊" },
    ],
    caseTypes: [
      { title: "หลังผ่าตัดกระดูก", description: "ฟื้นฟูหลังผ่าตัด TPLO, FHO", icon: "🦴" },
      { title: "หลังผ่าตัดสันหลัง", description: "ฟื้นฟูหลังผ่าตัด IVDD", icon: "🦽" },
      { title: "โรคข้อเสื่อม", description: "ลดปวด เพิ่มความคล่องตัว", icon: "🦿" },
      { title: "อัมพาต", description: "ฟื้นฟูการเคลื่อนไหว", icon: "♿" },
      { title: "ลดน้ำหนัก", description: "ออกกำลังกายในน้ำ", icon: "⚖️" },
      { title: "สัตว์สูงวัย", description: "รักษาความแข็งแรง", icon: "🐕‍🦺" },
    ],
    careProcess: [
      { step: 1, title: "ประเมิน", description: "ประเมินสภาพร่างกายและการเคลื่อนไหว", icon: "📋" },
      { step: 2, title: "วางแผน", description: "ออกแบบโปรแกรมเฉพาะบุคคล", icon: "📝" },
      { step: 3, title: "รักษา", description: "ทำกายภาพบำบัดตามโปรแกรม", icon: "🏃" },
      { step: 4, title: "ติดตาม", description: "ประเมินผลและปรับโปรแกรม", icon: "📊" },
      { step: 5, title: "แนะนำ", description: "ออกกำลังกายที่บ้าน", icon: "🏠" },
    ],
    diagnostics: [
      "การประเมินการเคลื่อนไหว (Gait Analysis)",
      "การวัดมุมข้อต่อ (Range of Motion)",
      "การประเมินความแข็งแรงกล้ามเนื้อ",
      "การประเมินความเจ็บปวด",
    ],
    treatments: [
      { id: "t1", title: "ไฮโดรเธอราพี", description: "ออกกำลังในน้ำลดแรงกระแทก", icon: "🏊" },
      { id: "t2", title: "เลเซอร์บำบัด", description: "ลดปวด ลดอักเสบ เร่งหาย", icon: "✨" },
      { id: "t3", title: "อัลตราซาวด์บำบัด", description: "คลายกล้ามเนื้อ ลดพังผืด", icon: "🔊" },
      { id: "t4", title: "ฝังเข็ม", description: "ลดปวด กระตุ้นการไหลเวียน", icon: "📍" },
    ],
    faq: [
      { question: "ควรเริ่มทำกายภาพบำบัดหลังผ่าตัดเมื่อไร?", answer: "ควรเริ่มโดยเร็วที่สุดหลังแพทย์อนุญาต ปกติ 2-7 วันหลังผ่าตัด" },
    ],
  },
  "senior-pet-center": {
    slug: "senior-pet-center",
    title: "ศูนย์สัตว์เลี้ยงสูงวัย",
    subtitle: "ดูแลสัตว์เลี้ยงวัยทองอย่างเข้าใจ",
    heroImage: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=1200&h=600&fit=crop",
    intro: "ศูนย์สัตว์เลี้ยงสูงวัย โรงพยาบาลสัตว์ทองหล่อ ให้บริการดูแลสุขภาพสัตว์เลี้ยงที่มีอายุมาก ด้วยโปรแกรมตรวจสุขภาพและการรักษาโรคเรื้อรัง",
    highlights: [
      { label: "ประสบการณ์", value: "20+ ปี", icon: "🏆" },
      { label: "เคสต่อปี", value: "3,000+", icon: "🐕" },
      { label: "ทีมแพทย์", value: "6 ท่าน", icon: "👨‍⚕️" },
      { label: "โปรแกรมตรวจ", value: "ครบวงจร", icon: "📋" },
    ],
    caseTypes: [
      { title: "โรคไต", description: "โรคไตเรื้อรังในสัตว์สูงวัย", icon: "🫘" },
      { title: "โรคหัวใจ", description: "โรคหัวใจที่พบบ่อยในวัยชรา", icon: "❤️" },
      { title: "โรคข้อเสื่อม", description: "ปวดข้อ เดินลำบาก", icon: "🦴" },
      { title: "เบาหวาน", description: "ควบคุมน้ำตาลในเลือด", icon: "💉" },
      { title: "มะเร็ง", description: "ตรวจคัดกรองและรักษา", icon: "🔬" },
      { title: "สมองเสื่อม", description: "Cognitive Dysfunction", icon: "🧠" },
    ],
    careProcess: [
      { step: 1, title: "ตรวจสุขภาพ", description: "ตรวจร่างกายและเลือดละเอียด", icon: "📋" },
      { step: 2, title: "ประเมินโรค", description: "วินิจฉัยโรคเรื้อรัง", icon: "🔍" },
      { step: 3, title: "วางแผน", description: "ออกแบบแผนดูแลเฉพาะ", icon: "📝" },
      { step: 4, title: "รักษา", description: "ให้การรักษาต่อเนื่อง", icon: "💊" },
      { step: 5, title: "ติดตาม", description: "นัดตรวจสม่ำเสมอ", icon: "📊" },
    ],
    diagnostics: [
      "ตรวจเลือดครบถ้วน",
      "ตรวจปัสสาวะ",
      "อัลตราซาวด์ช่องท้อง",
      "X-ray",
      "วัดความดันโลหิต",
    ],
    treatments: [
      { id: "t1", title: "จัดการโรคเรื้อรัง", description: "ควบคุมอาการและชะลอโรค", icon: "💊" },
      { id: "t2", title: "โภชนาการ", description: "อาหารเฉพาะโรค", icon: "🍖" },
      { id: "t3", title: "กายภาพบำบัด", description: "รักษาความแข็งแรง", icon: "🏃" },
      { id: "t4", title: "ดูแลคุณภาพชีวิต", description: "Palliative Care", icon: "🤲" },
    ],
    faq: [
      { question: "สุนัขและแมวควรเริ่มตรวจสุขภาพผู้สูงวัยเมื่อไร?", answer: "สุนัขพันธุ์ใหญ่ตั้งแต่ 6 ปี สุนัขพันธุ์เล็กและแมวตั้งแต่ 7-8 ปี" },
    ],
  },
  "cat-clinic": {
    slug: "cat-clinic",
    title: "คลินิกแมว",
    subtitle: "ดูแลแมวอย่างเข้าใจธรรมชาติ",
    heroImage: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=1200&h=600&fit=crop",
    intro: "คลินิกแมว โรงพยาบาลสัตว์ทองหล่อ ออกแบบมาเพื่อแมวโดยเฉพาะ ลดความเครียด สิ่งแวดล้อมเป็นมิตรกับแมว ด้วยทีมแพทย์ที่เข้าใจธรรมชาติแมว",
    highlights: [
      { label: "Cat Friendly", value: "Certified", icon: "🐱" },
      { label: "เคสต่อปี", value: "5,000+", icon: "😺" },
      { label: "ทีมแพทย์", value: "5 ท่าน", icon: "👨‍⚕️" },
      { label: "ห้องแยก", value: "เฉพาะแมว", icon: "🏠" },
    ],
    caseTypes: [
      { title: "โรคไตแมว", description: "โรคไตเรื้อรังที่พบบ่อย", icon: "🫘" },
      { title: "โรคเบาหวาน", description: "ควบคุมน้ำตาลในเลือด", icon: "💉" },
      { title: "โรคไทรอยด์", description: "ไทรอยด์ทำงานมากเกินไป", icon: "🦋" },
      { title: "โรคทางเดินปัสสาวะ", description: "FLUTD นิ่ว กระเพาะปัสสาวะอักเสบ", icon: "💧" },
      { title: "โรคหัวใจ HCM", description: "กล้ามเนื้อหัวใจหนาตัว", icon: "❤️" },
      { title: "โรคผิวหนัง", description: "ภูมิแพ้ เชื้อรา ปรสิต", icon: "🐾" },
    ],
    careProcess: [
      { step: 1, title: "ต้อนรับ", description: "ห้องรอแยกเฉพาะแมว", icon: "🏠" },
      { step: 2, title: "ตรวจอย่างนุ่มนวล", description: "ลดความเครียดให้แมว", icon: "🐱" },
      { step: 3, title: "วินิจฉัย", description: "ตรวจละเอียดตามอาการ", icon: "🔍" },
      { step: 4, title: "รักษา", description: "ให้การรักษาที่เหมาะสม", icon: "💊" },
      { step: 5, title: "ติดตาม", description: "นัดตรวจและปรับยา", icon: "📊" },
    ],
    diagnostics: [
      "ตรวจเลือดครบถ้วน",
      "ตรวจปัสสาวะ",
      "อัลตราซาวด์",
      "X-ray",
      "วัดความดันโลหิต",
    ],
    treatments: [
      { id: "t1", title: "รักษาโรคไต", description: "ยาและอาหารเฉพาะ", icon: "🫘" },
      { id: "t2", title: "รักษาเบาหวาน", description: "อินซูลินและอาหาร", icon: "💉" },
      { id: "t3", title: "รักษาโรคหัวใจ", description: "ยาและติดตามผล", icon: "❤️" },
      { id: "t4", title: "รักษาโรคผิวหนัง", description: "ยาและแชมพู", icon: "🩹" },
    ],
    faq: [
      { question: "ทำไมแมวควรมาคลินิกเฉพาะแมว?", answer: "แมวเป็นสัตว์ที่เครียดง่าย การมาคลินิกแยกช่วยลดความเครียดจากเสียงและกลิ่นสุนัข" },
    ],
  },
  "oral-and-dental-clinic": {
    slug: "oral-and-dental-clinic",
    title: "คลินิกช่องปากและฟัน",
    subtitle: "ดูแลสุขภาพช่องปากครบวงจร",
    heroImage: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=1200&h=600&fit=crop",
    intro: "คลินิกช่องปากและฟัน โรงพยาบาลสัตว์ทองหล่อ ให้บริการตรวจ ขูดหินปูน ถอนฟัน รักษารากฟัน และผ่าตัดช่องปาก",
    highlights: [
      { label: "ประสบการณ์", value: "15+ ปี", icon: "🏆" },
      { label: "เคสต่อปี", value: "4,000+", icon: "🦷" },
      { label: "ทีมแพทย์", value: "4 ท่าน", icon: "👨‍⚕️" },
      { label: "เครื่อง X-ray ฟัน", value: "Digital", icon: "📷" },
    ],
    caseTypes: [
      { title: "โรคเหงือกและปริทันต์", description: "เหงือกอักเสบ หนอง ฟันโยก", icon: "🦷" },
      { title: "หินปูน", description: "หินปูนสะสม กลิ่นปาก", icon: "🪨" },
      { title: "ฟันหัก", description: "ฟันหักจากอุบัติเหตุ", icon: "💔" },
      { title: "Tooth Resorption", description: "รากฟันถูกทำลาย พบมากในแมว", icon: "🔍" },
      { title: "เนื้องอกช่องปาก", description: "ก้อนเนื้อในปากหรือเหงือก", icon: "🔬" },
      { title: "ฟันน้ำนมค้าง", description: "ฟันน้ำนมไม่หลุด", icon: "🐶" },
    ],
    careProcess: [
      { step: 1, title: "ตรวจช่องปาก", description: "ตรวจสภาพฟันและเหงือก", icon: "👄" },
      { step: 2, title: "X-ray ฟัน", description: "ดูรากฟันและกระดูก", icon: "📷" },
      { step: 3, title: "วางแผน", description: "วางแผนการรักษา", icon: "📝" },
      { step: 4, title: "รักษา", description: "ขูดหินปูน ถอนฟัน ผ่าตัด", icon: "🦷" },
      { step: 5, title: "ดูแลต่อ", description: "แนะนำการแปรงฟัน", icon: "🪥" },
    ],
    diagnostics: [
      "การตรวจช่องปาก",
      "X-ray ฟัน Digital",
      "การวัดความลึกร่องเหงือก",
      "การตรวจชิ้นเนื้อ",
    ],
    treatments: [
      { id: "t1", title: "ขูดหินปูน", description: "ขจัดหินปูนและขัดฟัน", icon: "✨" },
      { id: "t2", title: "ถอนฟัน", description: "ถอนฟันที่เสียหาย", icon: "🦷" },
      { id: "t3", title: "รักษารากฟัน", description: "Root Canal Treatment", icon: "🏥" },
      { id: "t4", title: "ผ่าตัดช่องปาก", description: "ผ่าตัดเนื้องอก ซ่อมเพดาน", icon: "✂️" },
    ],
    faq: [
      { question: "ควรพาสัตว์เลี้ยงมาขูดหินปูนบ่อยแค่ไหน?", answer: "ขึ้นอยู่กับสภาพฟัน โดยทั่วไป 1-2 ปีครั้ง หรือตามคำแนะนำแพทย์" },
    ],
  },
  "internal-medicine-center": {
    slug: "internal-medicine-center",
    title: "ศูนย์อายุรกรรม",
    subtitle: "วินิจฉัยและรักษาโรคภายในอย่างครบวงจร",
    heroImage: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=1200&h=600&fit=crop",
    intro: "ศูนย์อายุรกรรม โรงพยาบาลสัตว์ทองหล่อ ให้บริการวินิจฉัยและรักษาโรคภายในทุกระบบ ด้วยทีมอายุรแพทย์ที่มีความเชี่ยวชาญ",
    highlights: [
      { label: "ประสบการณ์", value: "25+ ปี", icon: "🏆" },
      { label: "เคสต่อปี", value: "10,000+", icon: "🩺" },
      { label: "ทีมแพทย์", value: "8 ท่าน", icon: "👨‍⚕️" },
      { label: "ห้องแล็บ", value: "ครบวงจร", icon: "🔬" },
    ],
    caseTypes: [
      { title: "โรคทางเดินอาหาร", description: "อาเจียน ท้องเสีย ลำไส้อักเสบ", icon: "🫃" },
      { title: "โรคตับ", description: "ตับอักเสบ ตับวาย", icon: "🫀" },
      { title: "โรคไต", description: "ไตวายเฉียบพลันและเรื้อรัง", icon: "🫘" },
      { title: "โรคต่อมไร้ท่อ", description: "เบาหวาน ไทรอยด์ คุชชิง", icon: "🦋" },
      { title: "โรคติดเชื้อ", description: "ไข้หัด พาร์โว ลิวคีเมีย", icon: "🦠" },
      { title: "โรคเลือด", description: "โลหิตจาง มะเร็งเม็ดเลือด", icon: "🩸" },
    ],
    careProcess: [
      { step: 1, title: "ซักประวัติ", description: "สอบถามอาการละเอียด", icon: "📋" },
      { step: 2, title: "ตรวจร่างกาย", description: "ตรวจทุกระบบอย่างละเอียด", icon: "🩺" },
      { step: 3, title: "ตรวจแล็บ", description: "เลือด ปัสสาวะ ภาพวินิจฉัย", icon: "🔬" },
      { step: 4, title: "วินิจฉัย", description: "วินิจฉัยโรคและระยะ", icon: "📊" },
      { step: 5, title: "รักษา", description: "ให้การรักษาที่เหมาะสม", icon: "💊" },
    ],
    diagnostics: [
      "ตรวจเลือดครบถ้วน CBC, Chemistry",
      "ตรวจปัสสาวะ",
      "อัลตราซาวด์ช่องท้อง",
      "X-ray",
      "การส่องกล้อง",
    ],
    treatments: [
      { id: "t1", title: "รักษาด้วยยา", description: "ยารับประทานและยาฉีด", icon: "💊" },
      { id: "t2", title: "ให้สารน้ำ", description: "Fluid Therapy", icon: "💧" },
      { id: "t3", title: "ถ่ายเลือด", description: "Blood Transfusion", icon: "🩸" },
      { id: "t4", title: "โภชนาการบำบัด", description: "อาหารเฉพาะโรค", icon: "🍖" },
    ],
    faq: [
      { question: "สัตว์เลี้ยงมีอาการอย่างไรควรพบอายุรแพทย์?", answer: "อาการเช่น เบื่ออาหาร อาเจียน ท้องเสีย กินน้ำมาก ปัสสาวะผิดปกติ น้ำหนักลด" },
    ],
  },
  "oncology-and-cancer-clinic": {
    slug: "oncology-and-cancer-clinic",
    title: "คลินิกเนื้องอกและมะเร็ง",
    subtitle: "วินิจฉัยและรักษามะเร็งอย่างครบวงจร",
    heroImage: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1200&h=600&fit=crop",
    intro: "คลินิกเนื้องอกและมะเร็ง โรงพยาบาลสัตว์ทองหล่อ ให้บริการวินิจฉัย รักษา และดูแลสัตว์เลี้ยงที่เป็นมะเร็ง ด้วยทีมแพทย์เฉพาะทางและเทคโนโลยีที่ทันสมัย",
    highlights: [
      { label: "ประสบการณ์", value: "15+ ปี", icon: "🏆" },
      { label: "เคสต่อปี", value: "1,500+", icon: "🔬" },
      { label: "ทีมแพทย์", value: "4 ท่าน", icon: "👨‍⚕️" },
      { label: "เคมีบำบัด", value: "พร้อมบริการ", icon: "💉" },
    ],
    caseTypes: [
      { title: "มะเร็งต่อมน้ำเหลือง", description: "Lymphoma พบบ่อยในสุนัขและแมว", icon: "🩺" },
      { title: "มะเร็งเต้านม", description: "พบในสุนัขและแมวตัวเมีย", icon: "🔬" },
      { title: "มะเร็งกระดูก", description: "Osteosarcoma พบในสุนัขพันธุ์ใหญ่", icon: "🦴" },
      { title: "มะเร็งผิวหนัง", description: "Mast Cell Tumor, Melanoma", icon: "🐾" },
      { title: "มะเร็งม้าม", description: "Hemangiosarcoma", icon: "🫀" },
      { title: "เนื้องอกสมอง", description: "Brain Tumor", icon: "🧠" },
    ],
    careProcess: [
      { step: 1, title: "ตรวจก้อน", description: "เจาะชิ้นเนื้อหรือ FNA", icon: "🔍" },
      { step: 2, title: "วินิจฉัย", description: "ส่งตรวจพยาธิวิทยา", icon: "🔬" },
      { step: 3, title: "Staging", description: "ประเมินระยะมะเร็ง", icon: "📊" },
      { step: 4, title: "วางแผน", description: "เลือกวิธีรักษาที่เหมาะสม", icon: "📝" },
      { step: 5, title: "รักษา", description: "ผ่าตัด เคมี ฉายแสง", icon: "💊" },
    ],
    diagnostics: [
      "การเจาะชิ้นเนื้อ (Biopsy)",
      "FNA (Fine Needle Aspiration)",
      "CT Scan/MRI",
      "อัลตราซาวด์",
      "ตรวจเลือด",
    ],
    treatments: [
      { id: "t1", title: "ผ่าตัดตัดก้อน", description: "เอาก้อนมะเร็งออก", icon: "✂️" },
      { id: "t2", title: "เคมีบำบัด", description: "ยาฆ่าเซลล์มะเร็ง", icon: "💉" },
      { id: "t3", title: "รังสีรักษา", description: "ฉายแสงทำลายมะเร็ง", icon: "☢️" },
      { id: "t4", title: "Palliative Care", description: "ดูแลคุณภาพชีวิต", icon: "🤲" },
    ],
    faq: [
      { question: "สัตว์เลี้ยงเป็นมะเร็งรักษาหายได้หรือไม่?", answer: "ขึ้นอยู่กับชนิดและระยะมะเร็ง บางชนิดรักษาหายได้ บางชนิดควบคุมอาการได้" },
    ],
  },
  "orthopedic-center": {
    slug: "orthopedic-center",
    title: "ศูนย์กระดูกและข้อ",
    subtitle: "รักษาปัญหากระดูกและข้อทุกชนิด",
    heroImage: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=1200&h=600&fit=crop",
    intro: "ศูนย์กระดูกและข้อ โรงพยาบาลสัตว์ทองหล่อ ให้บริการวินิจฉัยและรักษาปัญหากระดูก ข้อต่อ และเส้นเอ็น ด้วยทีมศัลยแพทย์กระดูกที่มีความเชี่ยวชาญ",
    highlights: [
      { label: "ประสบการณ์", value: "20+ ปี", icon: "🏆" },
      { label: "ผ่าตัดต่อปี", value: "2,000+", icon: "🦴" },
      { label: "ทีมแพทย์", value: "5 ท่าน", icon: "👨‍⚕️" },
      { label: "เครื่องมือ", value: "ทันสมัย", icon: "🔬" },
    ],
    caseTypes: [
      { title: "กระดูกหัก", description: "กระดูกหักจากอุบัติเหตุ", icon: "🦴" },
      { title: "เอ็นไขว้หน้าขาด", description: "ACL/CCL Rupture", icon: "🦵" },
      { title: "สะบ้าเคลื่อน", description: "Patellar Luxation", icon: "🐕" },
      { title: "ข้อสะโพกเสื่อม", description: "Hip Dysplasia", icon: "🦿" },
      { title: "ข้อศอกเสื่อม", description: "Elbow Dysplasia", icon: "💪" },
      { title: "โรคข้ออักเสบ", description: "Arthritis", icon: "🔥" },
    ],
    careProcess: [
      { step: 1, title: "ตรวจเดิน", description: "ดูท่าทางการเดินและเคลื่อนไหว", icon: "🚶" },
      { step: 2, title: "ตรวจข้อ", description: "คลำและงอข้อต่อ", icon: "🔍" },
      { step: 3, title: "X-ray", description: "ถ่ายภาพกระดูกและข้อ", icon: "📷" },
      { step: 4, title: "วางแผน", description: "เลือกวิธีรักษา", icon: "📝" },
      { step: 5, title: "ผ่าตัด/รักษา", description: "ผ่าตัดหรือรักษาแบบประคับประคอง", icon: "🏥" },
    ],
    diagnostics: [
      "X-ray กระดูกและข้อ",
      "CT Scan",
      "การตรวจน้ำไขข้อ",
      "การส่องกล้องข้อ (Arthroscopy)",
    ],
    treatments: [
      { id: "t1", title: "ดามกระดูก", description: "ใส่แผ่นเหล็กและสกรู", icon: "🔩" },
      { id: "t2", title: "ผ่าตัด TPLO", description: "แก้ไขเอ็นไขว้หน้าขาด", icon: "🏥" },
      { id: "t3", title: "ผ่าตัดสะบ้า", description: "แก้ไขสะบ้าเคลื่อน", icon: "🦵" },
      { id: "t4", title: "เปลี่ยนข้อเทียม", description: "Total Hip Replacement", icon: "🦿" },
    ],
    faq: [
      { question: "สุนัขขาหลังเดินกะเผลก ควรทำอย่างไร?", answer: "ควรพาพบแพทย์เพื่อตรวจหาสาเหตุ อาจเป็นปัญหาข้อ เอ็น หรือกระดูก" },
    ],
  },
  "general-medicine-clinic": {
    slug: "general-medicine-clinic",
    title: "คลินิกทั่วไป",
    subtitle: "ดูแลสุขภาพสัตว์เลี้ยงเบื้องต้น",
    heroImage: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=1200&h=600&fit=crop",
    intro: "คลินิกทั่วไป โรงพยาบาลสัตว์ทองหล่อ ให้บริการตรวจสุขภาพ ฉีดวัคซีน ถ่ายพยาธิ และรักษาอาการเจ็บป่วยทั่วไป",
    highlights: [
      { label: "เปิดบริการ", value: "ทุกวัน", icon: "🏥" },
      { label: "เคสต่อปี", value: "30,000+", icon: "🐕" },
      { label: "ทีมแพทย์", value: "15+ ท่าน", icon: "👨‍⚕️" },
      { label: "รอไม่นาน", value: "< 30 นาที", icon: "⏰" },
    ],
    caseTypes: [
      { title: "ตรวจสุขภาพประจำปี", description: "เช็คสุขภาพทั่วไป", icon: "📋" },
      { title: "วัคซีน", description: "ฉีดวัคซีนป้องกันโรค", icon: "💉" },
      { title: "ถ่ายพยาธิ", description: "กำจัดพยาธิภายใน", icon: "🐛" },
      { title: "อาการไม่สบาย", description: "อาเจียน ท้องเสีย เบื่ออาหาร", icon: "🤒" },
      { title: "แผลและบาดเจ็บ", description: "ทำแผล เย็บแผล", icon: "🩹" },
      { title: "ปัญหาผิวหนังเบื้องต้น", description: "คัน ผื่น ขนร่วง", icon: "🐾" },
    ],
    careProcess: [
      { step: 1, title: "ลงทะเบียน", description: "แจ้งชื่อและรอเรียก", icon: "📝" },
      { step: 2, title: "ชั่งน้ำหนัก", description: "วัดน้ำหนักและอุณหภูมิ", icon: "⚖️" },
      { step: 3, title: "พบแพทย์", description: "ตรวจร่างกายและซักประวัติ", icon: "👨‍⚕️" },
      { step: 4, title: "รักษา", description: "ให้การรักษาหรือส่งต่อ", icon: "💊" },
      { step: 5, title: "รับยา", description: "รับยาและนัดติดตาม", icon: "🏠" },
    ],
    diagnostics: [
      "ตรวจร่างกายทั่วไป",
      "ตรวจอุจจาระ",
      "ตรวจเลือดเบื้องต้น",
    ],
    treatments: [
      { id: "t1", title: "ฉีดวัคซีน", description: "ป้องกันโรคต่างๆ", icon: "💉" },
      { id: "t2", title: "ถ่ายพยาธิ", description: "ยากินหรือยาหยด", icon: "💊" },
      { id: "t3", title: "ทำแผล", description: "ล้างแผลและเย็บ", icon: "🩹" },
      { id: "t4", title: "ให้ยา", description: "ยาแก้อักเสบ ยาปฏิชีวนะ", icon: "💊" },
    ],
    faq: [
      { question: "ควรพาสัตว์เลี้ยงมาตรวจสุขภาพบ่อยแค่ไหน?", answer: "อย่างน้อยปีละครั้ง สำหรับสัตว์สูงวัยควรทุก 6 เดือน" },
    ],
  },
  "emergency-accident-clinic": {
    slug: "emergency-accident-clinic",
    title: "คลินิกฉุกเฉินและอุบัติเหตุ",
    subtitle: "พร้อมให้บริการ 24 ชั่วโมง",
    heroImage: "https://images.unsplash.com/photo-1612531386530-97286d97c2d2?w=1200&h=600&fit=crop",
    intro: "คลินิกฉุกเฉินและอุบัติเหตุ โรงพยาบาลสัตว์ทองหล่อ เปิดให้บริการ 24 ชั่วโมง พร้อมทีมแพทย์และอุปกรณ์ช่วยชีวิตครบครัน",
    highlights: [
      { label: "เปิดบริการ", value: "24 ชม.", icon: "🚨" },
      { label: "เคสต่อปี", value: "5,000+", icon: "🏥" },
      { label: "ทีมแพทย์", value: "เวร 24 ชม.", icon: "👨‍⚕️" },
      { label: "ห้อง ICU", value: "พร้อมบริการ", icon: "🛏️" },
    ],
    caseTypes: [
      { title: "อุบัติเหตุรถชน", description: "บาดเจ็บจากรถ กระดูกหัก", icon: "🚗" },
      { title: "กินสิ่งแปลกปลอม", description: "กลืนของที่ไม่ควรกิน", icon: "🧸" },
      { title: "พิษ", description: "กินยาพิษ สารเคมี", icon: "☠️" },
      { title: "หายใจลำบาก", description: "หอบ เหนื่อย ปอดบวม", icon: "🫁" },
      { title: "ชัก", description: "ชักกระตุก หมดสติ", icon: "⚡" },
      { title: "ช็อก", description: "ซึม ไม่ตอบสนอง", icon: "💔" },
    ],
    careProcess: [
      { step: 1, title: "Triage", description: "คัดกรองความรุนแรง", icon: "🚨" },
      { step: 2, title: "Stabilize", description: "ให้การช่วยเหลือเบื้องต้น", icon: "💉" },
      { step: 3, title: "ตรวจวินิจฉัย", description: "หาสาเหตุอย่างรวดเร็ว", icon: "🔍" },
      { step: 4, title: "รักษา", description: "ให้การรักษาทันที", icon: "🏥" },
      { step: 5, title: "ดูแลต่อเนื่อง", description: "ICU หรือส่งต่อ", icon: "🛏️" },
    ],
    diagnostics: [
      "X-ray ฉุกเฉิน",
      "อัลตราซาวด์ FAST",
      "ตรวจเลือดด่วน",
      "ตรวจความดัน",
      "วัดออกซิเจนในเลือด",
    ],
    treatments: [
      { id: "t1", title: "CPR", description: "ช่วยฟื้นคืนชีพ", icon: "❤️" },
      { id: "t2", title: "ให้ออกซิเจน", description: "ช่วยหายใจ", icon: "🫁" },
      { id: "t3", title: "ผ่าตัดฉุกเฉิน", description: "ผ่าตัดทันที", icon: "🏥" },
      { id: "t4", title: "ถ่ายเลือด", description: "Blood Transfusion", icon: "🩸" },
    ],
    faq: [
      { question: "ควรพามาฉุกเฉินเมื่อไร?", answer: "เมื่อมีอาการรุนแรง เช่น หายใจลำบาก ชัก หมดสติ เลือดออกมาก หรือถูกรถชน" },
    ],
  },
  "alternative-and-holistic-medicine-clinic": {
    slug: "alternative-and-holistic-medicine-clinic",
    title: "คลินิกการแพทย์ทางเลือกและองค์รวม",
    subtitle: "รักษาแบบองค์รวม ผสมผสานตะวันออกและตะวันตก",
    heroImage: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1200&h=600&fit=crop",
    intro: "คลินิกการแพทย์ทางเลือกและองค์รวม โรงพยาบาลสัตว์ทองหล่อ ให้บริการฝังเข็ม นวดบำบัด สมุนไพร และการรักษาแบบองค์รวม",
    highlights: [
      { label: "ประสบการณ์", value: "10+ ปี", icon: "🏆" },
      { label: "เคสต่อปี", value: "800+", icon: "🌿" },
      { label: "ทีมแพทย์", value: "3 ท่าน", icon: "👨‍⚕️" },
      { label: "Certified", value: "IVAS/TCVM", icon: "📜" },
    ],
    caseTypes: [
      { title: "ปวดเรื้อรัง", description: "ข้อเสื่อม ปวดหลัง ปวดคอ", icon: "💔" },
      { title: "โรคผิวหนังเรื้อรัง", description: "ภูมิแพ้ที่ไม่ตอบสนองต่อยา", icon: "🐾" },
      { title: "โรคทางเดินอาหาร", description: "ท้องเสียเรื้อรัง อาเจียน", icon: "🫃" },
      { title: "ความวิตกกังวล", description: "กลัว ก้าวร้าว เครียด", icon: "😰" },
      { title: "โรคระบบประสาท", description: "อัมพาต อัมพฤกษ์", icon: "🧠" },
      { title: "มะเร็ง", description: "เสริมการรักษาหลัก", icon: "🎗️" },
    ],
    careProcess: [
      { step: 1, title: "ซักประวัติองค์รวม", description: "ดูทุกด้านของสุขภาพ", icon: "📋" },
      { step: 2, title: "ตรวจแบบ TCVM", description: "ลิ้น ชีพจร จุดกด", icon: "🔍" },
      { step: 3, title: "วินิจฉัย", description: "หาความไม่สมดุล", icon: "☯️" },
      { step: 4, title: "รักษา", description: "ฝังเข็ม นวด สมุนไพร", icon: "📍" },
      { step: 5, title: "ติดตาม", description: "นัดรักษาต่อเนื่อง", icon: "📊" },
    ],
    diagnostics: [
      "การตรวจแบบ TCVM",
      "การตรวจจุดกด",
      "การดูลิ้นและชีพจร",
    ],
    treatments: [
      { id: "t1", title: "ฝังเข็ม", description: "กระตุ้นจุดเพื่อรักษา", icon: "📍" },
      { id: "t2", title: "นวดบำบัด", description: "Tui-na Massage", icon: "💆" },
      { id: "t3", title: "สมุนไพรจีน", description: "ยาสมุนไพรตามตำรับ", icon: "🌿" },
      { id: "t4", title: "Food Therapy", description: "อาหารบำบัดตามธาตุ", icon: "🍲" },
    ],
    faq: [
      { question: "การฝังเข็มเจ็บหรือไม่?", answer: "เข็มมีขนาดเล็กมาก สัตว์ส่วนใหญ่ไม่รู้สึกเจ็บและมักผ่อนคลายระหว่างรักษา" },
    ],
  },
  "reproductive-and-fertility-clinic": {
    slug: "reproductive-and-fertility-clinic",
    title: "คลินิกระบบสืบพันธุ์และภาวะเจริญพันธุ์",
    subtitle: "ดูแลระบบสืบพันธุ์ครบวงจร",
    heroImage: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=1200&h=600&fit=crop",
    intro: "คลินิกระบบสืบพันธุ์และภาวะเจริญพันธุ์ โรงพยาบาลสัตว์ทองหล่อ ให้บริการผสมเทียม ดูแลการตั้งครรภ์ การคลอด และโรคระบบสืบพันธุ์",
    highlights: [
      { label: "ประสบการณ์", value: "15+ ปี", icon: "🏆" },
      { label: "เคสต่อปี", value: "1,000+", icon: "🐕" },
      { label: "ทีมแพทย์", value: "3 ท่าน", icon: "👨‍⚕️" },
      { label: "ผสมเทียม", value: "พร้อมบริการ", icon: "🔬" },
    ],
    caseTypes: [
      { title: "ผสมเทียม", description: "AI สดและแช่แข็ง", icon: "🔬" },
      { title: "ดูแลตั้งครรภ์", description: "ติดตามครรภ์และอัลตราซาวด์", icon: "🤰" },
      { title: "ช่วยคลอด", description: "ผ่าคลอดและคลอดปกติ", icon: "👶" },
      { title: "มดลูกอักเสบ", description: "Pyometra", icon: "🚨" },
      { title: "เนื้องอกเต้านม", description: "ตัดเต้านม", icon: "🔬" },
      { title: "ปัญหาฮอร์โมน", description: "ไม่เป็นสัด ฮอร์โมนผิดปกติ", icon: "🦋" },
    ],
    careProcess: [
      { step: 1, title: "ซักประวัติ", description: "ถามเรื่องสืบพันธุ์", icon: "📋" },
      { step: 2, title: "ตรวจสุขภาพ", description: "ตรวจระบบสืบพันธุ์", icon: "🔍" },
      { step: 3, title: "ตรวจเพิ่มเติม", description: "เลือด อัลตราซาวด์ ฮอร์โมน", icon: "🔬" },
      { step: 4, title: "รักษา/ดูแล", description: "ผสมเทียม ดูแลครรภ์ ผ่าตัด", icon: "💊" },
      { step: 5, title: "ติดตาม", description: "นัดตรวจครรภ์หรือติดตามผล", icon: "📊" },
    ],
    diagnostics: [
      "อัลตราซาวด์ตั้งครรภ์",
      "ตรวจฮอร์โมน Progesterone",
      "ตรวจ Vaginal Cytology",
      "ตรวจน้ำเชื้อ",
    ],
    treatments: [
      { id: "t1", title: "ผสมเทียม", description: "AI สดและแช่แข็ง", icon: "🔬" },
      { id: "t2", title: "ผ่าคลอด", description: "C-Section", icon: "🏥" },
      { id: "t3", title: "ผ่าตัดมดลูก", description: "ผ่าตัด Pyometra", icon: "✂️" },
      { id: "t4", title: "ทำหมัน", description: "ทำหมันตัวผู้และตัวเมีย", icon: "✂️" },
    ],
    faq: [
      { question: "ควรพาสัตว์เลี้ยงมาตรวจครรภ์เมื่อไร?", answer: "หลังผสม 25-30 วัน สามารถอัลตราซาวด์เห็นลูกได้" },
    ],
  },
  "service-center-for-sending-pets-abroad": {
    slug: "service-center-for-sending-pets-abroad",
    title: "จุดบริการส่งสัตว์เลี้ยงต่างประเทศ",
    subtitle: "ดูแลทุกขั้นตอนการเดินทางไปต่างประเทศ",
    heroImage: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1200&h=600&fit=crop",
    intro: "จุดบริการส่งสัตว์เลี้ยงต่างประเทศ โรงพยาบาลสัตว์ทองหล่อ ให้บริการตรวจสุขภาพ ฉีดวัคซีน ออกใบรับรอง และเตรียมเอกสารสำหรับเดินทางไปต่างประเทศ",
    highlights: [
      { label: "ประสบการณ์", value: "20+ ปี", icon: "🏆" },
      { label: "ประเทศ", value: "50+", icon: "🌍" },
      { label: "เคสต่อปี", value: "500+", icon: "✈️" },
      { label: "สำเร็จ", value: "99%", icon: "✅" },
    ],
    caseTypes: [
      { title: "ไปสหรัฐอเมริกา", description: "ตรวจสุขภาพ วัคซีน ใบรับรอง", icon: "🇺🇸" },
      { title: "ไปยุโรป", description: "Microchip, Rabies Titer Test", icon: "🇪🇺" },
      { title: "ไปญี่ปุ่น", description: "กักกัน 180 วัน หรือ Titer Test", icon: "🇯🇵" },
      { title: "ไปออสเตรเลีย", description: "กักกันและเอกสารพิเศษ", icon: "🇦🇺" },
      { title: "ไปสิงคโปร์", description: "AVA Permit", icon: "🇸🇬" },
      { title: "ประเทศอื่นๆ", description: "ตรวจสอบข้อกำหนดเฉพาะ", icon: "🌏" },
    ],
    careProcess: [
      { step: 1, title: "ปรึกษา", description: "แจ้งประเทศปลายทางและวันเดินทาง", icon: "📋" },
      { step: 2, title: "วางแผน", description: "เช็คข้อกำหนดและกำหนดการ", icon: "📝" },
      { step: 3, title: "เตรียมตัว", description: "ฉีดวัคซีน Microchip Titer Test", icon: "💉" },
      { step: 4, title: "ออกเอกสาร", description: "ใบรับรองสุขภาพและ CITES", icon: "📄" },
      { step: 5, title: "ส่งตัว", description: "ประสานงานกับสายการบิน", icon: "✈️" },
    ],
    diagnostics: [
      "ตรวจสุขภาพทั่วไป",
      "ตรวจเลือด",
      "Rabies Titer Test",
      "ตรวจพยาธิ",
    ],
    treatments: [
      { id: "t1", title: "ฝัง Microchip", description: "ISO Standard", icon: "📡" },
      { id: "t2", title: "วัคซีนพิษสุนัขบ้า", description: "ครบกำหนด", icon: "💉" },
      { id: "t3", title: "Titer Test", description: "ตรวจภูมิคุ้มกัน", icon: "🔬" },
      { id: "t4", title: "ออกใบรับรอง", description: "Health Certificate", icon: "📄" },
    ],
    faq: [
      { question: "ควรเริ่มเตรียมตัวล่วงหน้ากี่เดือน?", answer: "อย่างน้อย 4-6 เดือน สำหรับประเทศที่ต้อง Titer Test หรือกักกัน" },
    ],
  },
};

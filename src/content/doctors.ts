// Type definitions for doctors
export type Doctor = {
  id: string;
  name: string;
  position: string;
  image: string;
  branches: string[]; // array of branch slugs
  specializations: string[]; // array of center/clinic slugs
  languages: string[];
  education?: string[];
  experience?: string;
  bio?: string;
};

// All doctors data
export const doctors: Doctor[] = [
  // Cardiovascular Center
  {
    id: "doc-001",
    name: "สพ.ญ. สมศรี รักสัตว์",
    position: "หัวหน้าศูนย์หัวใจและหลอดเลือด",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop",
    branches: ["pethospital-thonglorpet-rama9", "pethospital-thonglorpet-sirindthorn-pinklao"],
    specializations: ["cardiovascular-center"],
    languages: ["ไทย", "English"],
    education: ["สพ.บ. จุฬาลงกรณ์มหาวิทยาลัย", "Diplomate, ACVIM (Cardiology)"],
    experience: "15 ปี",
  },
  {
    id: "doc-002",
    name: "น.สพ. วิชัย หัวใจดี",
    position: "สัตวแพทย์เฉพาะทางโรคหัวใจ",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&h=300&fit=crop",
    branches: ["pethospital-thonglorpet-rama9"],
    specializations: ["cardiovascular-center"],
    languages: ["ไทย", "English"],
    education: ["สพ.บ. มหาวิทยาลัยเกษตรศาสตร์", "Fellowship in Cardiology"],
    experience: "10 ปี",
  },

  // Eye Disease Center
  {
    id: "doc-003",
    name: "สพ.ญ. นภา ตาสว่าง",
    position: "หัวหน้าศูนย์โรคตา",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=300&h=300&fit=crop",
    branches: ["pethospital-thonglorpet-rama9", "pethospital-thonglorpet-rangsit"],
    specializations: ["eye-disease-center"],
    languages: ["ไทย", "English", "日本語"],
    education: ["สพ.บ. จุฬาลงกรณ์มหาวิทยาลัย", "Diplomate, ACVO"],
    experience: "12 ปี",
  },
  {
    id: "doc-004",
    name: "น.สพ. ปิยะ แสงจักษุ",
    position: "สัตวแพทย์เฉพาะทางจักษุ",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=300&h=300&fit=crop",
    branches: ["pethospital-thonglorpet-rama9"],
    specializations: ["eye-disease-center"],
    languages: ["ไทย", "English"],
    education: ["สพ.บ. มหาวิทยาลัยเชียงใหม่", "Residency in Ophthalmology"],
    experience: "8 ปี",
  },

  // Dermatology and Allergy Center
  {
    id: "doc-005",
    name: "สพ.ญ. ผิวพรรณ งามเลิศ",
    position: "หัวหน้าศูนย์ผิวหนังและภูมิแพ้",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop",
    branches: ["pethospital-thonglorpet-rama9", "srinakarin-l-pet-hospital"],
    specializations: ["dermatology-and-allergy-center"],
    languages: ["ไทย", "English"],
    education: ["สพ.บ. มหาวิทยาลัยเกษตรศาสตร์", "Diplomate, ACVD"],
    experience: "14 ปี",
  },
  {
    id: "doc-006",
    name: "น.สพ. ภูมิ แพ้ไม่กลัว",
    position: "สัตวแพทย์เฉพาะทางภูมิแพ้",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&h=300&fit=crop",
    branches: ["pethospital-thonglorpet-rama9"],
    specializations: ["dermatology-and-allergy-center"],
    languages: ["ไทย"],
    education: ["สพ.บ. จุฬาลงกรณ์มหาวิทยาลัย", "Certificate in Veterinary Dermatology"],
    experience: "7 ปี",
  },

  // Neurological and Spine Center
  {
    id: "doc-007",
    name: "น.สพ. สมอง เฉียบคม",
    position: "หัวหน้าศูนย์ระบบประสาท",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&h=300&fit=crop",
    branches: ["pethospital-thonglorpet-rama9"],
    specializations: ["neurological-and-spine-center"],
    languages: ["ไทย", "English", "中文"],
    education: ["สพ.บ. จุฬาลงกรณ์มหาวิทยาลัย", "Diplomate, ACVIM (Neurology)"],
    experience: "18 ปี",
  },
  {
    id: "doc-008",
    name: "สพ.ญ. กระดูก สันหลังแข็ง",
    position: "สัตวแพทย์ผ่าตัดสันหลัง",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=300&h=300&fit=crop",
    branches: ["pethospital-thonglorpet-rama9", "pethospital-thonglorpet-sirindthorn-pinklao"],
    specializations: ["neurological-and-spine-center", "orthopedic-center"],
    languages: ["ไทย", "English"],
    education: ["สพ.บ. มหาวิทยาลัยเกษตรศาสตร์", "Fellowship in Spine Surgery"],
    experience: "11 ปี",
  },

  // Surgery and Anesthesia Center
  {
    id: "doc-009",
    name: "น.สพ. ศัลยา มือทอง",
    position: "หัวหน้าศูนย์ศัลยกรรม",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&h=300&fit=crop",
    branches: ["pethospital-thonglorpet-rama9", "pethospital-thonglorpet-rangsit", "pethospital-thonglorpet-rama2"],
    specializations: ["surgery-and-anesthesia-center"],
    languages: ["ไทย", "English"],
    education: ["สพ.บ. จุฬาลงกรณ์มหาวิทยาลัย", "Diplomate, ACVS"],
    experience: "20 ปี",
  },
  {
    id: "doc-010",
    name: "สพ.ญ. วิสัญญี ปลอดภัย",
    position: "วิสัญญีแพทย์",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop",
    branches: ["pethospital-thonglorpet-rama9"],
    specializations: ["surgery-and-anesthesia-center"],
    languages: ["ไทย", "English"],
    education: ["สพ.บ. มหาวิทยาลัยเกษตรศาสตร์", "Diplomate, ACVAA"],
    experience: "12 ปี",
  },

  // Endoscopic Center
  {
    id: "doc-011",
    name: "น.สพ. ส่องกล้อง มองลึก",
    position: "หัวหน้าศูนย์ส่องกล้อง",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=300&h=300&fit=crop",
    branches: ["pethospital-thonglorpet-rama9"],
    specializations: ["endoscopic-diagnostic-and-surgical-center", "surgery-and-anesthesia-center"],
    languages: ["ไทย", "English"],
    education: ["สพ.บ. จุฬาลงกรณ์มหาวิทยาลัย", "Certificate in Minimally Invasive Surgery"],
    experience: "9 ปี",
  },

  // Radiation and Ultrasound Center
  {
    id: "doc-012",
    name: "สพ.ญ. รังสี ภาพชัด",
    position: "หัวหน้าศูนย์รังสีวินิจฉัย",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=300&h=300&fit=crop",
    branches: ["pethospital-thonglorpet-rama9", "pethospital-thonglorpet-sirindthorn-pinklao"],
    specializations: ["radiation-and-ultrasound-diagnostic-center"],
    languages: ["ไทย", "English"],
    education: ["สพ.บ. มหาวิทยาลัยเกษตรศาสตร์", "Diplomate, ACVR"],
    experience: "13 ปี",
  },

  // Exotic Animals (Animal Space Clinic)
  {
    id: "doc-013",
    name: "น.สพ. สัตว์แปลก รู้จริง",
    position: "หัวหน้า Animal Space Clinic",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&h=300&fit=crop",
    branches: ["pethospital-thonglorpet-rama9"],
    specializations: ["the-exotique"],
    languages: ["ไทย", "English"],
    education: ["สพ.บ. จุฬาลงกรณ์มหาวิทยาลัย", "Certificate in Exotic Animal Medicine"],
    experience: "10 ปี",
  },
  {
    id: "doc-014",
    name: "สพ.ญ. นก กระต่าย",
    position: "สัตวแพทย์สัตว์พิเศษ",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop",
    branches: ["pethospital-thonglorpet-rama9", "pethospital-thonglorpet-rangsit"],
    specializations: ["the-exotique"],
    languages: ["ไทย", "English", "中文"],
    education: ["สพ.บ. มหาวิทยาลัยเชียงใหม่", "Fellowship in Avian Medicine"],
    experience: "8 ปี",
  },

  // Physiotherapy Center
  {
    id: "doc-015",
    name: "สพ.ญ. ฟื้นฟู กายภาพ",
    position: "หัวหน้าศูนย์กายภาพบำบัด",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=300&h=300&fit=crop",
    branches: ["pethospital-thonglorpet-rama9"],
    specializations: ["physiotherapy-and-rehabilitation-center"],
    languages: ["ไทย", "English"],
    education: ["สพ.บ. มหาวิทยาลัยเกษตรศาสตร์", "Certificate in Animal Physiotherapy"],
    experience: "7 ปี",
  },

  // Senior Pet Center
  {
    id: "doc-016",
    name: "น.สพ. สูงวัย ใส่ใจ",
    position: "หัวหน้าศูนย์สัตว์เลี้ยงสูงวัย",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&h=300&fit=crop",
    branches: ["pethospital-thonglorpet-rama9", "srinakarin-l-pet-hospital"],
    specializations: ["senior-pet-center", "internal-medicine-center"],
    languages: ["ไทย", "English"],
    education: ["สพ.บ. จุฬาลงกรณ์มหาวิทยาลัย", "Certificate in Geriatric Medicine"],
    experience: "15 ปี",
  },

  // Cat Clinic
  {
    id: "doc-017",
    name: "สพ.ญ. แมว มิ้วมิ้ว",
    position: "หัวหน้าคลินิกแมว",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop",
    branches: ["pethospital-thonglorpet-rama9", "pethospital-thonglorpet-sukhumvit"],
    specializations: ["cat-clinic"],
    languages: ["ไทย", "English", "日本語"],
    education: ["สพ.บ. มหาวิทยาลัยเกษตรศาสตร์", "Certificate in Feline Medicine"],
    experience: "9 ปี",
  },

  // Oral and Dental Clinic
  {
    id: "doc-018",
    name: "น.สพ. ฟัน สะอาด",
    position: "หัวหน้าคลินิกช่องปากและฟัน",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=300&h=300&fit=crop",
    branches: ["pethospital-thonglorpet-rama9", "pethospital-thonglorpet-rama2"],
    specializations: ["oral-and-dental-clinic"],
    languages: ["ไทย", "English"],
    education: ["สพ.บ. จุฬาลงกรณ์มหาวิทยาลัย", "Diplomate, AVDC"],
    experience: "11 ปี",
  },

  // Internal Medicine Center
  {
    id: "doc-019",
    name: "สพ.ญ. อายุรกรรม รักษาลึก",
    position: "หัวหน้าศูนย์อายุรกรรม",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=300&h=300&fit=crop",
    branches: ["pethospital-thonglorpet-rama9", "pethospital-thonglorpet-sirindthorn-pinklao"],
    specializations: ["internal-medicine-center"],
    languages: ["ไทย", "English"],
    education: ["สพ.บ. มหาวิทยาลัยเกษตรศาสตร์", "Diplomate, ACVIM (SAIM)"],
    experience: "16 ปี",
  },

  // Oncology and Cancer Clinic
  {
    id: "doc-020",
    name: "น.สพ. มะเร็ง ไม่กลัว",
    position: "หัวหน้าคลินิกเนื้องอกและมะเร็ง",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&h=300&fit=crop",
    branches: ["pethospital-thonglorpet-rama9"],
    specializations: ["oncology-and-cancer-clinic"],
    languages: ["ไทย", "English"],
    education: ["สพ.บ. จุฬาลงกรณ์มหาวิทยาลัย", "Diplomate, ACVIM (Oncology)"],
    experience: "14 ปี",
  },

  // Orthopedic Center
  {
    id: "doc-021",
    name: "น.สพ. กระดูก แข็งแรง",
    position: "หัวหน้าศูนย์กระดูกและข้อ",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=300&h=300&fit=crop",
    branches: ["pethospital-thonglorpet-rama9", "pethospital-thonglorpet-rangsit"],
    specializations: ["orthopedic-center"],
    languages: ["ไทย", "English"],
    education: ["สพ.บ. มหาวิทยาลัยเกษตรศาสตร์", "Diplomate, ACVS (Orthopedics)"],
    experience: "13 ปี",
  },

  // General Medicine Clinic
  {
    id: "doc-022",
    name: "สพ.ญ. รักษา ทั่วไป",
    position: "สัตวแพทย์ทั่วไป",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop",
    branches: ["pethospital-thonglorpet-rama9", "pethospital-thonglorpet-rama2", "pethospital-thonglorpet-rangsit"],
    specializations: ["general-medicine-clinic"],
    languages: ["ไทย"],
    education: ["สพ.บ. จุฬาลงกรณ์มหาวิทยาลัย"],
    experience: "5 ปี",
  },
  {
    id: "doc-023",
    name: "น.สพ. วัคซีน ครบถ้วน",
    position: "สัตวแพทย์ทั่วไป",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&h=300&fit=crop",
    branches: ["pethospital-thonglorpet-sirindthorn-pinklao", "srinakarin-l-pet-hospital"],
    specializations: ["general-medicine-clinic"],
    languages: ["ไทย", "English"],
    education: ["สพ.บ. มหาวิทยาลัยเกษตรศาสตร์"],
    experience: "6 ปี",
  },

  // Emergency Clinic
  {
    id: "doc-024",
    name: "น.สพ. ฉุกเฉิน ทันใจ",
    position: "หัวหน้าคลินิกฉุกเฉิน",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=300&h=300&fit=crop",
    branches: ["pethospital-thonglorpet-rama9"],
    specializations: ["emergency-accident-clinic"],
    languages: ["ไทย", "English"],
    education: ["สพ.บ. จุฬาลงกรณ์มหาวิทยาลัย", "Certificate in Emergency and Critical Care"],
    experience: "12 ปี",
  },
  {
    id: "doc-025",
    name: "สพ.ญ. อุบัติเหตุ เร่งด่วน",
    position: "สัตวแพทย์ฉุกเฉิน",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=300&h=300&fit=crop",
    branches: ["pethospital-thonglorpet-rama9", "pethospital-thonglorpet-sirindthorn-pinklao"],
    specializations: ["emergency-accident-clinic"],
    languages: ["ไทย"],
    education: ["สพ.บ. มหาวิทยาลัยเกษตรศาสตร์"],
    experience: "8 ปี",
  },

  // Alternative Medicine Clinic
  {
    id: "doc-026",
    name: "สพ.ญ. ฝังเข็ม องค์รวม",
    position: "หัวหน้าคลินิกการแพทย์ทางเลือก",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop",
    branches: ["pethospital-thonglorpet-rama9"],
    specializations: ["alternative-and-holistic-medicine-clinic"],
    languages: ["ไทย", "English", "中文"],
    education: ["สพ.บ. จุฬาลงกรณ์มหาวิทยาลัย", "Certificate in Veterinary Acupuncture", "Certificate in Traditional Chinese Veterinary Medicine"],
    experience: "10 ปี",
  },

  // Reproductive Clinic
  {
    id: "doc-027",
    name: "น.สพ. สืบพันธุ์ ดูแลครบ",
    position: "หัวหน้าคลินิกระบบสืบพันธุ์",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&h=300&fit=crop",
    branches: ["pethospital-thonglorpet-rama9"],
    specializations: ["reproductive-and-fertility-clinic"],
    languages: ["ไทย", "English"],
    education: ["สพ.บ. มหาวิทยาลัยเกษตรศาสตร์", "Diplomate, ACT"],
    experience: "11 ปี",
  },

  // Pet Abroad Service
  {
    id: "doc-028",
    name: "สพ.ญ. ส่งออก ต่างประเทศ",
    position: "หัวหน้าจุดบริการส่งสัตว์เลี้ยงต่างประเทศ",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=300&h=300&fit=crop",
    branches: ["pethospital-thonglorpet-rama9"],
    specializations: ["service-center-for-sending-pets-abroad"],
    languages: ["ไทย", "English", "日本語", "中文"],
    education: ["สพ.บ. จุฬาลงกรณ์มหาวิทยาลัย"],
    experience: "8 ปี",
  },

  // Telemedicine
  {
    id: "doc-029",
    name: "น.สพ. ออนไลน์ สะดวก",
    position: "สัตวแพทย์ Telemedicine",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=300&h=300&fit=crop",
    branches: ["pethospital-thonglorpet-rama9"],
    specializations: ["telemedicine-service", "general-medicine-clinic"],
    languages: ["ไทย", "English"],
    education: ["สพ.บ. มหาวิทยาลัยเกษตรศาสตร์"],
    experience: "6 ปี",
  },

  // Branch-based doctors (Chiang Mai)
  {
    id: "doc-030",
    name: "น.สพ. เชียงใหม่ ภูเขา",
    position: "หัวหน้าสาขาเชียงใหม่",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&h=300&fit=crop",
    branches: ["pethospital-thonglorpet-chiangmai", "pethospital-thonglorpet-chiangmaiairport"],
    specializations: ["general-medicine-clinic", "surgery-and-anesthesia-center"],
    languages: ["ไทย", "English"],
    education: ["สพ.บ. มหาวิทยาลัยเชียงใหม่"],
    experience: "12 ปี",
  },

  // Branch-based doctors (Pattaya)
  {
    id: "doc-031",
    name: "สพ.ญ. พัทยา ทะเล",
    position: "หัวหน้าสาขาพัทยา",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop",
    branches: ["pethospital-thonglorpet-pattaya"],
    specializations: ["general-medicine-clinic", "emergency-accident-clinic"],
    languages: ["ไทย", "English", "Русский"],
    education: ["สพ.บ. จุฬาลงกรณ์มหาวิทยาลัย"],
    experience: "10 ปี",
  },

  // Branch-based doctors (Phuket)
  {
    id: "doc-032",
    name: "น.สพ. ภูเก็ต อันดามัน",
    position: "หัวหน้าสาขาภูเก็ต",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=300&h=300&fit=crop",
    branches: ["pethospital-thonglorpet-phuket"],
    specializations: ["general-medicine-clinic", "surgery-and-anesthesia-center"],
    languages: ["ไทย", "English", "中文"],
    education: ["สพ.บ. มหาวิทยาลัยสงขลานครินทร์"],
    experience: "9 ปี",
  },
];

// Helper function to get doctors by center/clinic specialization slug
export function getDoctorsBySpecialization(centerSlug: string): Doctor[] {
  return doctors.filter((doc) => doc.specializations.includes(centerSlug));
}

// Helper function to get doctors by branch slug
export function getDoctorsByBranch(branchSlug: string): Doctor[] {
  return doctors.filter((doc) => doc.branches.includes(branchSlug));
}

// Helper function to get a single doctor by ID
export function getDoctorById(doctorId: string): Doctor | undefined {
  return doctors.find((doc) => doc.id === doctorId);
}

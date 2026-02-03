# Backend Integration Guide

เอกสารนี้สรุปโครงสร้างข้อมูลและ API endpoints ที่ต้องพัฒนาสำหรับเชื่อมต่อกับ Backend

## 📊 สรุปโครงสร้างข้อมูลปัจจุบัน

### Content Files (`src/content/`)

| File | Description | Data Type |
|------|-------------|-----------|
| `site.ts` | ข้อมูลเว็บไซต์, Navigation, Policies | `NavItem[]`, `site` object |
| `home.ts` | เนื้อหาหน้าแรก | `homeContent` object |
| `about.ts` | เกี่ยวกับโรงพยาบาล | `aboutContent` object |
| `articles.ts` | บทความสุขภาพสัตว์ | `Article[]`, `articleCategories` |
| `branches.ts` | สาขาโรงพยาบาล | `Branch[]` |
| `centers.ts` | ศูนย์และคลินิก | `Center[]` |
| `centerDetails.ts` | รายละเอียดศูนย์ | `CenterDetail` object |
| `doctors.ts` | ข้อมูลแพทย์ | `Doctor[]` |
| `petcare.ts` | บริการเพ็ทแคร์ | `PetcareService[]` |
| `careers.ts` | ตำแหน่งงาน | `careersContent` object |
| `news.ts` | ข่าวสารและกิจกรรม | `newsContent` object |
| `membership.ts` | สมาชิกและสิทธิประโยชน์ | `membershipContent` object |
| `awards.ts` | รางวัลและการรับรอง | `awardsContent` object |
| `contact.ts` | ข้อมูลติดต่อ | `contactContent` object |
| `policies.ts` | นโยบายต่างๆ | `policyTemplates` object |

---

## 🔌 API Endpoints ที่ต้องพัฒนา

### 1. Articles API
```
GET  /api/articles              # รายการบทความทั้งหมด
GET  /api/articles/:slug        # รายละเอียดบทความ
GET  /api/articles/category/:slug  # บทความตามหมวดหมู่
POST /api/articles              # สร้างบทความใหม่ (Admin)
PUT  /api/articles/:slug        # แก้ไขบทความ (Admin)
DELETE /api/articles/:slug      # ลบบทความ (Admin)
```

**Article Schema:**
```typescript
type Article = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  category: string;
  centers: string[];
  author?: string;
  publishedAt: string;
  readTime?: string;
  tags?: string[];
};
```

### 2. Branches API
```
GET  /api/branches              # รายการสาขาทั้งหมด
GET  /api/branches/:slug        # รายละเอียดสาขา
```

**Branch Schema:**
```typescript
type Branch = {
  slug: string;
  title: string;
  image: string;
  address: string;
  phone: string;
  hours: string;
  mapUrl?: string;
  latitude?: number;
  longitude?: number;
};
```

### 3. Doctors API
```
GET  /api/doctors               # รายการแพทย์ทั้งหมด
GET  /api/doctors/:id           # รายละเอียดแพทย์
GET  /api/doctors?branch=:slug  # แพทย์ตามสาขา
GET  /api/doctors?center=:slug  # แพทย์ตามศูนย์
```

**Doctor Schema:**
```typescript
type Doctor = {
  id: string;
  name: string;
  position: string;
  image: string;
  branches: string[];
  specializations: string[];
  languages: string[];
  education?: string[];
  experience?: string;
  bio?: string;
  schedule?: DoctorSchedule[];
};
```

### 4. Centers API
```
GET  /api/centers               # รายการศูนย์ทั้งหมด
GET  /api/centers/:slug         # รายละเอียดศูนย์
```

**Center Schema:**
```typescript
type Center = {
  slug: string;
  title: string;
  description: string;
  image: string;
  heroImage?: string;
  subtitle?: string;
  highlights?: { icon: string; label: string; value: string }[];
  services?: string[];
  equipment?: string[];
};
```

### 5. Petcare Services API
```
GET  /api/petcare               # รายการบริการเพ็ทแคร์
GET  /api/petcare/:slug         # รายละเอียดบริการ
```

### 6. Promotions API
```
GET  /api/promotions            # รายการโปรโมชั่นทั้งหมด
GET  /api/promotions/:id        # รายละเอียดโปรโมชั่น
GET  /api/promotions?category=:cat  # โปรโมชั่นตามหมวดหมู่
```

**Promotion Schema:**
```typescript
type Promotion = {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  price?: number;
  originalPrice?: number;
  validFrom: string;
  validTo: string;
  terms?: string[];
  branches?: string[];
};
```

### 7. News API
```
GET  /api/news                  # รายการข่าวทั้งหมด
GET  /api/news/:slug            # รายละเอียดข่าว
GET  /api/news?category=:cat    # ข่าวตามหมวดหมู่
```

### 8. Careers API
```
GET  /api/careers               # รายการตำแหน่งงาน
GET  /api/careers/:id           # รายละเอียดตำแหน่ง
POST /api/careers/apply         # สมัครงาน
```

### 9. Contact/Appointment API (มีอยู่แล้ว)
```
POST /api/contact               # ส่งข้อความติดต่อ/นัดหมาย
```

---

## 📝 Page Metadata Summary

| Page | Title | Description | Status |
|------|-------|-------------|--------|
| `/` | โรงพยาบาลสัตว์ทองหล่อ | Thonglor Pet Hospital | ✅ |
| `/about` | ข้อมูลโรงพยาบาล | รู้จักโรงพยาบาลสัตว์ทองหล่อ... | ✅ |
| `/articles` | บทความ | บทความสุขภาพสัตว์เลี้ยง... | ✅ |
| `/articles/[slug]` | Dynamic | Dynamic from article | ✅ |
| `/branches` | สาขาทั้งหมด | ค้นหาสาขาโรงพยาบาลสัตว์ทองหล่อ... | ✅ |
| `/branches/[slug]` | Dynamic | Dynamic from branch | ✅ |
| `/centers` | ศูนย์และคลินิก | ทีมสัตวแพทย์เฉพาะทาง... | ✅ |
| `/centers/[slug]` | Dynamic | Dynamic from center | ✅ |
| `/services` | บริการ | รวมบริการทั้งหมด... | ✅ |
| `/services/doctors` | ค้นหาแพทย์ | - (client component) | ⚠️ |
| `/services/petcare` | เพ็ทแคร์ | ยกระดับความสุข... | ✅ |
| `/services/pet-hotel` | ห้องพักสัตว์เลี้ยง | บริการห้องพัก... | ✅ |
| `/services/pet-insurance` | ประกันภัยสัตว์เลี้ยง | ประกันภัยสัตว์เลี้ยง... | ✅ |
| `/promotions` | แพ็กเกจและโปรโมชั่น | แพ็กเกจและโปรโมชั่นพิเศษ... | ✅ |
| `/appointment` | ทำนัดหมาย | - (in layout) | ✅ |
| `/contact` | ติดต่อเรา | - (in layout) | ✅ |
| `/news` | ข่าวสารและกิจกรรม | ติดตามข่าวสาร... | ✅ |
| `/careers` | ร่วมงานกับเรา | ตำแหน่งงานว่างและสวัสดิการ | ✅ |
| `/membership` | สมาชิก | สิทธิประโยชน์และบริการ... | ✅ |
| `/awards` | รางวัลและการรับรอง | รางวัลและการรับรองคุณภาพ... | ✅ |
| `/policies/*` | นโยบายต่างๆ | - | ✅ |

---

## 🔄 Data Migration Steps

### Step 1: Create Database Schema
สร้าง tables ตาม schema ที่กำหนดไว้ข้างต้น

### Step 2: Migrate Static Content
นำข้อมูลจาก `src/content/*.ts` ไปใส่ใน database

### Step 3: Create API Routes
สร้าง API routes ใน `src/app/api/` ตาม endpoints ที่กำหนด

### Step 4: Update Frontend
แก้ไข pages ให้ fetch data จาก API แทนการ import จาก content files

### Example: Converting Articles Page
```typescript
// Before (Static)
import { articles } from "@/content/articles";

// After (API)
async function getArticles() {
  const res = await fetch('/api/articles');
  return res.json();
}

export default async function ArticlesPage() {
  const articles = await getArticles();
  // ...
}
```

---

## 🔐 Authentication (Future)

สำหรับ Admin Dashboard ในอนาคต:
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`
- Middleware สำหรับ protected routes

---

## 📦 Recommended Stack

- **Database**: PostgreSQL / MySQL / MongoDB
- **ORM**: Prisma / Drizzle
- **Authentication**: NextAuth.js / Clerk
- **Image Storage**: Cloudinary / AWS S3 / Vercel Blob
- **CMS (Optional)**: Sanity / Contentful / Strapi

---

## ✅ Current Status

- ✅ All pages have proper metadata
- ✅ Content structure is well-defined
- ✅ Data types are exported for reuse
- ✅ API route example exists (`/api/contact`)
- ✅ Forms ready for backend integration
- ⏳ Promotions page needs real data
- ⏳ News detail page needs implementation

---

*Last updated: February 2026*

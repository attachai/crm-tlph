# Thonglor Pet (Next.js 16 + Tailwind)

โปรเจกต์นี้เป็นโครง Next.js 16 (App Router) ที่ถอดโครงสร้างหน้าเว็บหลักจาก thonglorpet.com ให้เป็นโค้ดแบบ data-driven
เพื่อให้อนาคตเปลี่ยนจาก `content objects` ไปเป็น `API` ได้ง่าย

## วิธีรัน

```bash
npm install
npm run dev
```

เปิดเบราว์เซอร์ที่ `http://localhost:3000`

## โครงสร้างสำคัญ

- `src/content/*` : เก็บ content แบบ Object (เปลี่ยนไปดึง API ได้ภายหลัง)
- `src/components/*` : UI components
- `src/app/*` : routes (App Router)

## เปลี่ยนไปดึง WordPress API ภายหลัง

โดยทั่วไป WordPress จะมี REST API ที่ `https://thonglorpet.com/wp-json/wp/v2/...`
คุณสามารถเขียน data fetch ใน server component แล้ว map เป็น shape เดียวกับ content objects ได้ทันที

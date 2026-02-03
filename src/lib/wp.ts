/**
 * ตัวอย่าง helper สำหรับดึงข้อมูลจาก WordPress REST API
 * ปรับ endpoint/params ตามที่เว็บต้นทางเปิดให้ใช้งาน
 *
 * Example:
 *   const page = await wpGet<any>(`/wp/v2/pages?slug=about-us`);
 */
const WP_BASE = process.env.WP_BASE_URL ?? "https://thonglorpet.com/wp-json";

export async function wpGet<T>(path: string, init?: RequestInit): Promise<T> {
  const url = `${WP_BASE}${path.startsWith("/") ? "" : "/"}${path}`;
  const res = await fetch(url, { ...init, next: { revalidate: 300 } });
  if (!res.ok) throw new Error(`WP GET failed: ${res.status} ${url}`);
  return (await res.json()) as T;
}

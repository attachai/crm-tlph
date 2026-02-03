import { NextResponse } from "next/server";

export async function POST(req: Request) {
  // NOTE: ตัวอย่าง endpoint ภายในโปรเจกต์
  // - ในโปรดักชัน คุณอาจส่งต่อไปยัง CRM, Email, LINE OA, หรือระบบนัดหมาย
  const payload = await req.json().catch(() => ({}));

  // eslint-disable-next-line no-console
  console.log("[contact]", payload);

  return NextResponse.json({ ok: true });
}

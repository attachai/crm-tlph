"use client";

import { useState, useTransition } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Container } from "@/components/Container";
import { Card, CardContent } from "@/components/Card";
import { cn } from "@/lib/utils";

type FormState = {
  name: string;
  phone: string;
  petType: string;
  branch: string;
  note: string;
};

export default function AppointmentPage() {
  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    petType: "",
    branch: "",
    note: "",
  });
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");
  const [isPending, startTransition] = useTransition();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      try {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ type: "appointment", ...form }),
        });
        if (!res.ok) throw new Error("failed");
        setStatus("sent");
        setForm({ name: "", phone: "", petType: "", branch: "", note: "" });
      } catch {
        setStatus("error");
      }
    });
  }

  return (
    <>
      <PageHeader
        title="ทำนัดหมาย"
        subtitle="ตัวอย่างฟอร์ม (ส่งไป API route ภายในโปรเจกต์) — สามารถเปลี่ยนให้เรียกบริการจริงได้ภายหลัง"
      />
      <Container className="py-10">
        <Card>
          <CardContent className="p-6">
            <form onSubmit={submit} className="grid gap-4 md:grid-cols-2">
              <Field label="ชื่อ-นามสกุล">
                <input
                  className={inputCls}
                  value={form.name}
                  onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                  required
                />
              </Field>

              <Field label="เบอร์โทร">
                <input
                  className={inputCls}
                  value={form.phone}
                  onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                  required
                />
              </Field>

              <Field label="ประเภทสัตว์เลี้ยง">
                <select
                  className={inputCls}
                  value={form.petType}
                  onChange={(e) => setForm((prev) => ({ ...prev, petType: e.target.value }))}
                >
                  <option value="">เลือก</option>
                  <option value="dog">สุนัข</option>
                  <option value="cat">แมว</option>
                  <option value="exotic">สัตว์พิเศษ</option>
                </select>
              </Field>

              <Field label="สาขาที่ต้องการ">
                <input
                  className={inputCls}
                  value={form.branch}
                  onChange={(e) => setForm((prev) => ({ ...prev, branch: e.target.value }))}
                  placeholder="เช่น พระราม 9"
                />
              </Field>

              <div className="md:col-span-2">
                <Field label="รายละเอียดเพิ่มเติม">
                  <textarea
                    className={cn(inputCls, "min-h-[120px]")}
                    value={form.note}
                    onChange={(e) => setForm((prev) => ({ ...prev, note: e.target.value }))}
                    placeholder="อาการ/สิ่งที่ต้องการปรึกษา/ช่วงเวลาที่สะดวก"
                  />
                </Field>
              </div>

              <div className="md:col-span-2 flex items-center gap-3">
                <button
                  type="submit"
                  disabled={isPending}
                  className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-60"
                >
                  {isPending ? "กำลังส่ง..." : "ส่งคำขอนัดหมาย"}
                </button>

                {status === "sent" ? (
                  <span className="text-sm text-emerald-600">ส่งเรียบร้อย</span>
                ) : null}
                {status === "error" ? (
                  <span className="text-sm text-red-600">
                    ส่งไม่สำเร็จ ลองใหม่อีกครั้ง
                  </span>
                ) : null}
              </div>
            </form>
          </CardContent>
        </Card>
      </Container>
    </>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="grid gap-2 text-sm">
      <span className="font-medium text-slate-900">{label}</span>
      {children}
    </label>
  );
}

const inputCls =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-slate-400";

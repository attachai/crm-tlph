"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/Container";
import { Card, CardContent } from "@/components/Card";
import { contactContent } from "@/content/contact";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");
  const [isPending, startTransition] = useTransition();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      try {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ type: "contact", name, email, phone, subject, message }),
        });
        if (!res.ok) throw new Error("failed");
        setStatus("sent");
        setName("");
        setEmail("");
        setPhone("");
        setSubject("");
        setMessage("");
      } catch {
        setStatus("error");
      }
    });
  }

  return (
    <>
      <div className="relative bg-slate-900 text-white">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src={contactContent.hero.image}
            alt={contactContent.hero.title}
            fill
            className="object-cover opacity-30"
            priority
          />
        </div>
        <Container className="relative py-16">
          <h1 className="text-3xl font-bold sm:text-4xl">{contactContent.hero.title}</h1>
          <p className="mt-2 text-lg text-slate-300">{contactContent.hero.subtitle}</p>
        </Container>
      </div>

      <Container className="py-12">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-12">
          {contactContent.contactMethods.map((method) => (
            <a
              key={method.title}
              href={method.href}
              className="group rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-soft transition-shadow hover:shadow-md"
            >
              <div className="text-4xl mb-3">{method.icon}</div>
              <div className="font-semibold text-slate-900">{method.title}</div>
              <div className="text-sm text-slate-600 mt-1">{method.value}</div>
              <div className="text-xs text-slate-500 mt-1">{method.description}</div>
            </a>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <Card>
              <CardContent className="p-6">
                <h2 className="text-lg font-semibold text-slate-900 mb-4">สำนักงานใหญ่</h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <span className="text-xl">🏢</span>
                    <div>
                      <div className="font-medium text-slate-900">{contactContent.headOffice.name}</div>
                      <div className="text-sm text-slate-600">{contactContent.headOffice.address}</div>
                      <div className="text-xs text-slate-500 mt-1">
                        เลขประจำตัวผู้เสียภาษี: {contactContent.headOffice.taxId}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-xl">📞</span>
                    <div>
                      <div className="font-medium text-slate-900">โทรศัพท์</div>
                      <a href={`tel:${contactContent.headOffice.phone}`} className="text-sm text-slate-600 hover:text-slate-900">
                        {contactContent.headOffice.phone}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-xl">📧</span>
                    <div>
                      <div className="font-medium text-slate-900">อีเมล</div>
                      <a href={`mailto:${contactContent.headOffice.email}`} className="text-sm text-slate-600 hover:text-slate-900">
                        {contactContent.headOffice.email}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-xl">🕐</span>
                    <div>
                      <div className="font-medium text-slate-900">เวลาทำการ</div>
                      <div className="text-sm text-slate-600">{contactContent.headOffice.hours}</div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-slate-200">
                  <h3 className="font-semibold text-slate-900 mb-3">แผนกต่างๆ</h3>
                  <div className="space-y-3">
                    {contactContent.departments.map((dept) => (
                      <div key={dept.name} className="flex justify-between items-center text-sm">
                        <div>
                          <div className="font-medium text-slate-900">{dept.name}</div>
                          <div className="text-xs text-slate-500">{dept.description}</div>
                        </div>
                        <a href={`tel:${dept.phone.replace(/\s/g, "")}`} className="text-slate-600 hover:text-slate-900">
                          {dept.phone}
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div>
            <Card>
              <CardContent className="p-6">
                <h2 className="text-lg font-semibold text-slate-900 mb-4">{contactContent.form.title}</h2>
                <p className="text-sm text-slate-600 mb-4">{contactContent.form.description}</p>
                <form onSubmit={submit} className="grid gap-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="grid gap-2 text-sm">
                      <span className="font-medium text-slate-900">ชื่อ-นามสกุล *</span>
                      <input
                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-slate-400"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                    </label>
                    <label className="grid gap-2 text-sm">
                      <span className="font-medium text-slate-900">อีเมล *</span>
                      <input
                        type="email"
                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-slate-400"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </label>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="grid gap-2 text-sm">
                      <span className="font-medium text-slate-900">เบอร์โทรศัพท์ *</span>
                      <input
                        type="tel"
                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-slate-400"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                      />
                    </label>
                    <label className="grid gap-2 text-sm">
                      <span className="font-medium text-slate-900">เรื่อง *</span>
                      <input
                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-slate-400"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        required
                      />
                    </label>
                  </div>
                  <label className="grid gap-2 text-sm">
                    <span className="font-medium text-slate-900">ข้อความ *</span>
                    <textarea
                      className="min-h-[120px] w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-slate-400"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                    />
                  </label>

                  <div className="flex items-center gap-3">
                    <button
                      type="submit"
                      disabled={isPending}
                      className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-60"
                    >
                      {isPending ? "กำลังส่ง..." : "ส่งข้อความ"}
                    </button>

                    {status === "sent" && (
                      <span className="text-sm text-emerald-600">ส่งเรียบร้อย</span>
                    )}
                    {status === "error" && (
                      <span className="text-sm text-red-600">ส่งไม่สำเร็จ</span>
                    )}
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </Container>

      <div className="bg-slate-50">
        <Container className="py-12">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-slate-900">ต้องการนัดหมายล่วงหน้า?</h2>
            <p className="mt-2 text-slate-600">จองคิวออนไลน์เพื่อความสะดวกรวดเร็ว</p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <Link
                href="/appointment"
                className="rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800"
              >
                ทำนัดหมาย
              </Link>
              <Link
                href="/branches"
                className="rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50"
              >
                ค้นหาสาขา
              </Link>
            </div>
          </div>
        </Container>
      </div>
    </>
  );
}

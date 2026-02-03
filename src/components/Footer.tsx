import Link from "next/link";
import { Container } from "@/components/Container";
import { site } from "@/content/site";

const currentYear = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-brand-100 bg-brand-50">
      <Container className="py-10">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="text-base font-semibold text-brand-700">{site.name}</div>
            <p className="mt-2 text-sm text-slate-600">{site.hq.company}</p>
            <p className="mt-2 text-sm text-slate-600">{site.hq.address}</p>
            <p className="mt-2 text-sm text-slate-600">เลขผู้เสียภาษี: {site.hq.taxId}</p>
            <p className="mt-2 text-sm text-slate-600">โทร: {site.phone}</p>
          </div>

          <div>
            <div className="text-sm font-semibold text-slate-900">นโยบาย</div>
            <ul className="mt-3 space-y-2 text-sm">
              {site.policies.map((p) => (
                <li key={p.href}>
                  <Link className="text-slate-600 hover:text-slate-900" href={p.href}>
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-sm font-semibold text-slate-900">ลิงก์</div>
            <div className="mt-3 flex flex-wrap gap-2">
              <a
                className="rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
                href={site.socials.facebook}
                target="_blank"
                rel="noreferrer"
              >
                Facebook
              </a>
              <a
                className="rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
                href={site.socials.line}
                target="_blank"
                rel="noreferrer"
              >
                LINE
              </a>
            </div>

            <p className="mt-6 text-xs text-slate-500">
              © {currentYear} {site.name}. All rights reserved.
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}

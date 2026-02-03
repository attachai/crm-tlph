import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/Container";
import { newsContent } from "@/content/news";

export const metadata = {
  title: "ข่าวสารและกิจกรรม",
  description: "ติดตามข่าวสารและกิจกรรมจากโรงพยาบาลสัตว์ทองหล่อ",
};

export default function NewsPage() {
  return (
    <>
      <div className="relative bg-slate-900 text-white">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src={newsContent.hero.image}
            alt={newsContent.hero.title}
            fill
            className="object-cover opacity-30"
            priority
          />
        </div>
        <Container className="relative py-16">
          <h1 className="text-3xl font-bold sm:text-4xl">{newsContent.hero.title}</h1>
          <p className="mt-2 text-lg text-slate-300">{newsContent.hero.subtitle}</p>
        </Container>
      </div>

      <Container className="py-12">
        <div className="flex flex-wrap gap-2 mb-8">
          {newsContent.categories.map((cat) => (
            <button
              key={cat.id}
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:border-slate-300"
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {newsContent.news.map((item) => (
            <Link
              key={item.id}
              href={`/news/${item.slug}`}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft transition-shadow hover:shadow-md"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute top-3 left-3">
                  <span className="rounded-full bg-slate-900/80 px-3 py-1 text-xs font-medium text-white">
                    {newsContent.categories.find((c) => c.id === item.category)?.label}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <div className="text-xs text-slate-500 mb-2">{item.date}</div>
                <h3 className="font-semibold text-slate-900 group-hover:text-slate-700">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-500 line-clamp-2">{item.excerpt}</p>
                <div className="mt-3 text-sm font-medium text-slate-900">อ่านต่อ →</div>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </>
  );
}

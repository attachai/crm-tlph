import Link from "next/link";
import Image from "next/image";
import { PageHeader } from "@/components/PageHeader";
import { Container } from "@/components/Container";
import { Card, CardContent } from "@/components/Card";
import { articles, articleCategories } from "@/content/articles";
import { centers } from "@/content/centers";

// Category slug mapping
const categorySlugMap: Record<string, string> = {
  "สุนัข": "dog",
  "แมว": "cat",
  "สัตว์พิเศษ": "exotic",
  "ไลฟ์สไตล์": "lifestyle",
  "โรคและการรักษา": "disease-and-treatment",
  "โรคที่พบบ่อยในสัตว์เลี้ยง": "common-diseases-in-pets",
};

export const metadata = {
  title: "บทความ",
  description: "บทความสุขภาพสัตว์เลี้ยง ความรู้และข้อมูลที่เป็นประโยชน์สำหรับเจ้าของสัตว์เลี้ยง จากทีมสัตวแพทย์ผู้เชี่ยวชาญ",
};

export default function ArticlesPage() {

  const getCenterTitle = (slug: string) => {
    const center = centers.find((c) => c.slug === slug);
    return center?.title || slug;
  };

  return (
    <>
      <PageHeader
        title="บทความสุขภาพสัตว์เลี้ยง"
        subtitle="ความรู้และข้อมูลที่เป็นประโยชน์สำหรับเจ้าของสัตว์เลี้ยง จากทีมสัตวแพทย์ผู้เชี่ยวชาญ"
      />

      <Container className="py-10">
        {/* Category Filter */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">หมวดหมู่</h2>
          <div className="flex flex-wrap gap-2">
            <span className="px-4 py-2 text-sm rounded-full bg-brand-500 text-white">
              ทั้งหมด
            </span>
            {articleCategories.map((cat) => (
              <Link
                key={cat}
                href={`/articles/category/${categorySlugMap[cat]}`}
                className="px-4 py-2 text-sm rounded-full bg-brand-50 text-brand-600 hover:bg-brand-100 transition-colors"
              >
                {cat}
              </Link>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-slate-600">
            พบ <span className="font-semibold text-slate-900">{articles.length}</span> บทความ
          </p>
        </div>

        {/* Articles Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <Link key={article.id} href={`/articles/${article.slug}`}>
              <Card className="overflow-hidden hover:shadow-lg transition-shadow group h-full">
                <div className="relative aspect-video overflow-hidden bg-slate-100">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-3 py-1 bg-brand-500 text-white text-xs font-medium rounded-full">
                      {article.category}
                    </span>
                  </div>
                </div>
                <CardContent className="p-5">
                  <h3 className="font-semibold text-slate-900 mb-2 line-clamp-2 group-hover:text-brand-600 transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-sm text-slate-600 mb-3 line-clamp-2">
                    {article.excerpt}
                  </p>
                  
                  {/* Related Centers */}
                  <div className="flex flex-wrap gap-1 mb-3">
                    {article.centers.slice(0, 2).map((centerSlug) => (
                      <span
                        key={centerSlug}
                        className="px-2 py-0.5 bg-slate-100 text-slate-600 text-xs rounded"
                      >
                        {getCenterTitle(centerSlug)}
                      </span>
                    ))}
                    {article.centers.length > 2 && (
                      <span className="text-xs text-slate-400">
                        +{article.centers.length - 2}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-500 pt-3 border-t border-slate-100">
                    <span>{article.publishedAt}</span>
                    {article.readTime && <span>{article.readTime}</span>}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

      </Container>
    </>
  );
}

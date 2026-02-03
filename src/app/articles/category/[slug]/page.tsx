"use client";

import { useState, useMemo, use } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { Container } from "@/components/Container";
import { Card, CardContent } from "@/components/Card";
import { articles, articleCategories, type ArticleCategory } from "@/content/articles";
import { centers } from "@/content/centers";

// Category slug mapping
const categorySlugMap: Record<string, ArticleCategory> = {
  dog: "สุนัข",
  cat: "แมว",
  exotic: "สัตว์พิเศษ",
  lifestyle: "ไลฟ์สไตล์",
  "disease-and-treatment": "โรคและการรักษา",
  "common-diseases-in-pets": "โรคที่พบบ่อยในสัตว์เลี้ยง",
};

const slugToCategoryMap = Object.entries(categorySlugMap).reduce(
  (acc, [slug, category]) => ({ ...acc, [category]: slug }),
  {} as Record<ArticleCategory, string>
);

type Props = {
  params: Promise<{ slug: string }>;
};

export default function ArticleCategoryPage({ params }: Props) {
  const { slug } = use(params);
  const category = categorySlugMap[slug];

  if (!category) {
    notFound();
  }

  const getCenterTitle = (centerSlug: string) => {
    const center = centers.find((c) => c.slug === centerSlug);
    return center?.title || centerSlug;
  };

  const filteredArticles = articles.filter((a) => a.category === category);

  return (
    <>
      <PageHeader
        title={`บทความ: ${category}`}
        subtitle="ความรู้และข้อมูลที่เป็นประโยชน์สำหรับเจ้าของสัตว์เลี้ยง จากทีมสัตวแพทย์ผู้เชี่ยวชาญ"
      />

      <Container className="py-10">
        {/* Category Filter */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">หมวดหมู่</h2>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/articles"
              className="px-4 py-2 text-sm rounded-full bg-brand-50 text-brand-600 hover:bg-brand-100 transition-colors"
            >
              ทั้งหมด
            </Link>
            {articleCategories.map((cat) => (
              <Link
                key={cat}
                href={`/articles/category/${slugToCategoryMap[cat]}`}
                className={`px-4 py-2 text-sm rounded-full transition-colors ${
                  category === cat
                    ? "bg-brand-500 text-white"
                    : "bg-brand-50 text-brand-600 hover:bg-brand-100"
                }`}
              >
                {cat}
              </Link>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-slate-600">
            พบ <span className="font-semibold text-slate-900">{filteredArticles.length}</span> บทความ
            <span className="text-slate-400"> ในหมวด "{category}"</span>
          </p>
        </div>

        {/* Articles Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredArticles.map((article) => (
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

        {/* Empty State */}
        {filteredArticles.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-500">ไม่พบบทความในหมวดหมู่นี้</p>
            <Link
              href="/articles"
              className="mt-4 inline-block text-brand-600 hover:text-brand-700 font-medium"
            >
              ดูบทความทั้งหมด
            </Link>
          </div>
        )}
      </Container>
    </>
  );
}

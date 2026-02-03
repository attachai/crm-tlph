import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { Card, CardContent } from "@/components/Card";
import { articles, getArticleBySlug, getArticlesByCenter } from "@/content/articles";
import { centers } from "@/content/centers";

export const dynamicParams = true;

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  return {
    title: article?.title ?? "บทความ",
    description: article?.excerpt,
  };
}

export default async function ArticleDetailPage({ params }: Props) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const getCenterTitle = (centerSlug: string) => {
    const center = centers.find((c) => c.slug === centerSlug);
    return center?.title || centerSlug;
  };

  // Get related articles from the same centers
  const relatedArticles = article.centers
    .flatMap((centerSlug) => getArticlesByCenter(centerSlug))
    .filter((a) => a.id !== article.id)
    .filter((a, index, self) => self.findIndex((t) => t.id === a.id) === index)
    .slice(0, 3);

  return (
    <>
      {/* Hero Section */}
      <div className="relative h-[300px] md:h-[400px] bg-slate-900">
        <Image
          src={article.image}
          alt={article.title}
          fill
          className="object-cover opacity-60"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
        <Container className="relative h-full flex items-end pb-10">
          <div className="max-w-3xl">
            <span className="inline-block px-3 py-1 bg-brand-500 text-white text-sm font-medium rounded-full mb-4">
              {article.category}
            </span>
            <h1 className="text-2xl md:text-4xl font-bold text-white mb-4">
              {article.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-white/80 text-sm">
              {article.author && (
                <span className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  {article.author}
                </span>
              )}
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                {article.publishedAt}
              </span>
              {article.readTime && (
                <span className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {article.readTime}
                </span>
              )}
            </div>
          </div>
        </Container>
      </div>

      <Container className="py-10">
        <div className="grid gap-10 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="prose prose-slate max-w-none prose-headings:text-brand-700 prose-a:text-brand-600">
              <p className="text-lg text-slate-600 mb-6">{article.excerpt}</p>
              <div 
                className="whitespace-pre-wrap"
                dangerouslySetInnerHTML={{ __html: article.content.replace(/\n/g, '<br/>').replace(/## /g, '<h2 class="text-xl font-bold mt-8 mb-4 text-brand-700">').replace(/### /g, '<h3 class="text-lg font-semibold mt-6 mb-3 text-slate-800">').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/- (.*?)(<br\/>|$)/g, '<li class="ml-4">$1</li>') }}
              />
            </div>

            {/* Related Centers */}
            <div className="mt-10 pt-8 border-t border-slate-200">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">ศูนย์และคลินิกที่เกี่ยวข้อง</h3>
              <div className="flex flex-wrap gap-2">
                {article.centers.map((centerSlug) => (
                  <Link
                    key={centerSlug}
                    href={`/centers/${centerSlug}`}
                    className="px-4 py-2 bg-brand-50 text-brand-600 text-sm rounded-full hover:bg-brand-100 transition-colors"
                  >
                    {getCenterTitle(centerSlug)}
                  </Link>
                ))}
              </div>
            </div>

            {/* Share */}
            <div className="mt-8 pt-8 border-t border-slate-200">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">แชร์บทความนี้</h3>
              <div className="flex gap-3">
                <button className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors">
                  Facebook
                </button>
                <button className="px-4 py-2 bg-green-500 text-white text-sm rounded-lg hover:bg-green-600 transition-colors">
                  LINE
                </button>
                <button className="px-4 py-2 bg-slate-200 text-slate-700 text-sm rounded-lg hover:bg-slate-300 transition-colors">
                  คัดลอกลิงก์
                </button>
              </div>
            </div>

            {/* Contact Info - like reference website */}
            <div className="mt-8 pt-8 border-t border-slate-200 bg-slate-50 -mx-4 px-4 py-6 rounded-xl md:-mx-0 md:px-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">
                หากมีข้อสงสัยเกี่ยวกับการดูแลสัตว์เลี้ยง สนใจบริการ อาบน้ำตัดขน ว่ายน้ำ สั่งซื้อสินค้าสัตว์เลี้ยงออนไลน์ สามารถสอบถามได้ที่
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-brand-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <a href="tel:02-079-9999" className="text-brand-600 hover:text-brand-700 font-medium">
                    Tel. 02-079-9999
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1.41 14.59L7.05 13l1.41-1.41 2.12 2.12 4.24-4.24 1.41 1.41-5.64 5.71z" />
                  </svg>
                  <a href="https://lin.ee/u7YUU64" target="_blank" rel="noopener noreferrer" className="text-green-600 hover:text-green-700 font-medium">
                    LINE @jaothonglor
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-blue-600 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                  <a href="https://www.facebook.com/ThonglorPet" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700 font-medium">
                    Facebook: ThonglorPet
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-brand-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <Link href="/appointment" className="text-brand-600 hover:text-brand-700 font-medium">
                    นัดหมายสัตวแพทย์ หรือบริการอื่นๆ
                  </Link>
                </div>
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-orange-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                  <a href="https://tlpet.club/petshop" target="_blank" rel="noopener noreferrer" className="text-orange-600 hover:text-orange-700 font-medium">
                    สั่งซื้อสินค้าสัตว์เลี้ยงออนไลน์
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* CTA Box */}
            <Card className="bg-brand-50 border-brand-100 mb-6">
              <CardContent className="p-6 text-center">
                <h3 className="text-lg font-semibold text-brand-700 mb-2">มีคำถาม?</h3>
                <p className="text-sm text-brand-600 mb-4">ปรึกษาทีมสัตวแพทย์ผู้เชี่ยวชาญของเรา</p>
                <Link
                  href="/appointment"
                  className="inline-block w-full px-6 py-3 bg-brand-500 text-white text-sm font-medium rounded-lg hover:bg-brand-600 transition-colors"
                >
                  นัดหมายแพทย์
                </Link>
              </CardContent>
            </Card>

            {/* Related Articles */}
            {relatedArticles.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-4">บทความที่เกี่ยวข้อง</h3>
                <div className="space-y-4">
                  {relatedArticles.map((related) => (
                    <Link key={related.id} href={`/articles/${related.slug}`}>
                      <Card className="overflow-hidden hover:shadow-md transition-shadow">
                        <div className="flex gap-3 p-3">
                          <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                            <Image
                              src={related.image}
                              alt={related.title}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-slate-900 text-sm line-clamp-2 hover:text-brand-600 transition-colors">
                              {related.title}
                            </h4>
                            <span className="text-xs text-slate-500 mt-1 block">
                              {related.category}
                            </span>
                          </div>
                        </div>
                      </Card>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </Container>

      {/* Back Link */}
      <Container className="pb-10">
        <Link
          href="/articles"
          className="inline-flex items-center gap-2 text-brand-600 hover:text-brand-700 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          กลับไปหน้าบทความ
        </Link>
      </Container>
    </>
  );
}

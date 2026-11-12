import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

import { getAllPosts } from "@/lib/api";

export async function generateMetadata(): Promise<Metadata> {
  const posts = await getAllPosts();
  const featuredArticle = posts.length > 0 ? posts[0] : null;

  const title = "Khám Phá";
  const description = "Khám phá tin tức, sự kiện & câu chuyện thương hiệu từ BARISHIDI PARIS.";

  return {
    title: title,
    description: description,
    alternates: {
      canonical: "https://barishidi.com.vn/kham-pha",
    },
    openGraph: {
      title: title,
      description: description,
      url: "https://barishidi.com.vn/kham-pha",
      type: "website",
      images: featuredArticle?.image ? [{ url: featuredArticle.image, width: 1200, height: 630, alt: title }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: title,
      description: description,
      images: featuredArticle?.image ? [featuredArticle.image] : undefined,
    }
  };
}

export default async function ExplorePage() {
  const posts = await getAllPosts();
  
  // Lấy bài viết mới nhất làm Featured Article, các bài còn lại làm danh sách
  const featuredArticle = posts.length > 0 ? posts[0] : null;
  const latestArticles = posts.length > 1 ? posts.slice(1) : [];

  return (
    <main className="min-h-screen bg-background pb-20 pt-24">
      {/* Page Header */}
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20 text-center mb-16">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-primary tracking-wide mb-6">
          Khám Phá
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed uppercase tracking-widest text-xs font-medium">
          Tin tức, sự kiện & Câu chuyện thương hiệu
        </p>
      </div>

      {/* Featured Article */}
      {featuredArticle && (
        <section className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20 mb-20">
          <Link href={featuredArticle.href} className="group flex flex-col lg:flex-row gap-8 lg:gap-16 items-center">
            <div className="relative w-full lg:w-3/5 aspect-[16/9] lg:aspect-[4/3] bg-muted overflow-hidden">
              <Image
                src={featuredArticle.image}
                alt={featuredArticle.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
            <div className="w-full lg:w-2/5 flex flex-col justify-center">
              <div className="text-accent text-[11px] uppercase tracking-widest font-medium mb-4">Bài Viết Nổi Bật</div>
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif text-primary leading-tight mb-6 group-hover:text-primary/70 transition-colors">
                {featuredArticle.title}
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8 text-[15px] line-clamp-4">
                {featuredArticle.excerpt}
              </p>
              <span className="text-[12px] uppercase tracking-widest font-medium text-primary border-b border-primary pb-1 inline-block w-fit">
                Đọc tiếp
              </span>
            </div>
          </Link>
        </section>
      )}

      {/* Latest News Grid */}
      <section className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="flex justify-between items-center py-6 border-b border-border mb-12">
          <div className="text-[13px] uppercase tracking-widest font-medium text-primary">
            Cập nhật mới nhất
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {latestArticles.map((article) => (
            <Link key={article.id} href={article.href} className="group flex flex-col">
              <div className="relative w-full aspect-[4/3] mb-6 bg-muted overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
              <div className="flex items-center gap-4 text-[11px] uppercase tracking-widest font-medium text-muted-foreground mb-3">
                <span className="text-accent">{article.category}</span>
                <span>•</span>
                <span>{article.date}</span>
              </div>
              <h3 className="text-3xl font-serif text-primary mb-3 leading-snug group-hover:text-primary/70 transition-colors">
                {article.title}
              </h3>
              <p className="text-[14px] leading-relaxed text-muted-foreground line-clamp-3 mb-6">
                {article.excerpt}
              </p>
              <span className="mt-auto text-[11px] uppercase tracking-widest font-medium text-primary hover:text-accent transition-colors flex items-center gap-2">
                Đọc bài viết
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </section>

    </main>
  );
}

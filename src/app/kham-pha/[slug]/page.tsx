import { getPostBySlug, getAllPosts } from "@/lib/api";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

// Next.js SSR real-time rendering
export async function generateStaticParams() {
  const posts = await getAllPosts();
  if (!posts || posts.length === 0) {
    return [{ slug: 'empty-placeholder' }];
  }
  return posts.map((post) => ({
    slug: post.href.split('/').pop() || '',
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const post = await getPostBySlug(resolvedParams.slug);

  if (!post) {
    return {};
  }

  // Loại bỏ các thẻ HTML nếu excerpt chứa HTML
  const stripHtml = (html: string) => html.replace(/<[^>]*>?/gm, '');
  const description = post.excerpt ? stripHtml(post.excerpt) : "Khám phá bài viết mới từ Barishidi Paris.";

  return {
    title: post.title,
    description: description,
    openGraph: {
      title: post.title,
      description: description,
      url: post.href || `/kham-pha`,
      type: 'article',
      images: post.image ? [{ url: post.image, width: 1200, height: 630, alt: post.title }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: description,
      images: post.image ? [post.image] : undefined,
    },
  };
}

export default async function PostDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const post = await getPostBySlug(resolvedParams.slug);

  if (!post) {
    notFound();
  }

  // Lấy các bài viết khác để làm "Bài viết liên quan"
  const allPosts = await getAllPosts();
  const relatedPosts = allPosts.filter(p => p.id !== post.id).slice(0, 3);

  return (
    <main className="min-h-screen bg-background pb-20 pt-20">
      
      {/* Article Header */}
      <header className="max-w-[1000px] mx-auto px-6 md:px-12 mt-12 text-center">
        <div className="flex items-center justify-center gap-4 text-[12px] uppercase tracking-widest font-medium text-muted-foreground mb-6">
          <span className="text-accent">{post.category}</span>
          <span>•</span>
          <span>{post.date}</span>
        </div>
        
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-serif text-primary leading-tight mb-12 drop-shadow-sm">
          {post.title}
        </h1>
      </header>

      {/* Featured Image */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 mb-16">
        <div className="relative w-full aspect-[16/9] md:aspect-[21/9] overflow-hidden bg-muted">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover"
          />
        </div>
      </div>

      {/* Article Content */}
      <article className="max-w-[1400px] mx-auto px-6 md:px-12 text-primary">
        {/* Render HTML content from WordPress */}
        <div 
          className="post-content leading-[1.8] text-[15px] md:text-[16px] text-muted-foreground"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
        
        <div className="mt-16 mb-8 w-16 h-px bg-border mx-auto"></div>
        
        <div className="text-center text-[12px] uppercase tracking-widest font-medium text-primary mb-16">
          <Link href="/kham-pha" className="hover:text-accent transition-colors flex items-center justify-center gap-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
            Quay lại trang Khám phá
          </Link>
        </div>
      </article>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20 mt-20 pt-16 border-t border-border">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-4xl font-serif text-primary">Có thể bạn quan tâm</h2>
            <Link href="/kham-pha" className="text-[11px] uppercase tracking-widest font-medium text-primary hover:text-accent transition-colors">
              Xem tất cả
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-12">
            {relatedPosts.map((article) => (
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
      )}

    </main>
  );
}

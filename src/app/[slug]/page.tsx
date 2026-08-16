import { notFound } from "next/navigation";
import { getAllPageSlugs, getPageBySlug } from "@/lib/api";
import type { Metadata } from "next";

export async function generateStaticParams() {
  const slugs = await getAllPageSlugs();
  if (!slugs || slugs.length === 0) {
    return [{ slug: 'empty-placeholder' }];
  }
  return slugs.map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const page = await getPageBySlug(resolvedParams.slug);
  
  if (!page) {
    return {
      title: "Page Not Found",
    };
  }
  
  return {
    title: page.seo?.title || page.title,
    description: page.seo?.metaDesc || "",
  };
}

export default async function WordPressPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const page = await getPageBySlug(resolvedParams.slug);
  
  if (!page) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-background pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-6 md:px-12 lg:px-20">
        <h1 className="text-4xl md:text-5xl font-serif text-gray-900 mb-12 border-b border-gray-200 pb-8 text-center">
          {page.title}
        </h1>
        
        {/* Render WP Content */}
        <div 
          className="text-gray-700 leading-relaxed space-y-6 [&>h1]:text-3xl [&>h1]:font-serif [&>h1]:mb-6 [&>h2]:text-2xl [&>h2]:font-serif [&>h2]:mb-4 [&>h2]:mt-10 [&>h3]:text-xl [&>h3]:font-serif [&>h3]:mb-3 [&>p]:mb-4 [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-4 [&>ol]:list-decimal [&>ol]:pl-6 [&>ol]:mb-4 [&_a]:text-black [&_a]:underline hover:[&_a]:text-gray-500 [&_img]:mx-auto [&_img]:rounded-lg [&_img]:my-8 [&_strong]:text-black"
          dangerouslySetInnerHTML={{ __html: page.content || "" }}
        />
      </div>
    </main>
  );
}

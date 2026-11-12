import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getLookbookBySlug, getLookbooks, getProductsBySlugs } from "@/lib/api";
import { ArrowLeft } from "lucide-react";

export async function generateStaticParams() {
  const guides = await getLookbooks();
  if (!guides || guides.length === 0) {
    return [{ id: 'empty-placeholder' }];
  }
  return guides.map((guide) => ({
    id: guide.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const guide = await getLookbookBySlug(id);

  if (!guide) {
    return {};
  }

  const stripHtml = (html: string) => html.replace(/<[^>]*>?/gm, '');
  const description = guide.content ? stripHtml(guide.content) : "Khám phá bộ trang phục từ Barishidi Paris.";
  const imageUrl = guide.featuredImage?.node?.sourceUrl || guide.lookbookFields?.thumbnailImage?.node?.sourceUrl;

  return {
    title: guide.title,
    description: description,
    alternates: {
      canonical: `https://barishidi.com.vn/kham-pha/cam-nang/${guide.slug}`,
    },
    openGraph: {
      title: guide.title,
      description: description,
      url: `https://barishidi.com.vn/kham-pha/cam-nang/${guide.slug}`,
      type: 'article',
      images: imageUrl ? [{ url: imageUrl, width: 1200, height: 630, alt: guide.title }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: guide.title,
      description: description,
      images: imageUrl ? [imageUrl] : undefined,
    },
  };
}

export default async function StyleGuideDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const guide = await getLookbookBySlug(id);
  
  if (!guide) {
    notFound();
  }

  // Lấy danh sách sản phẩm thật từ WordPress thông qua slug
  const productSlugs = guide.lookbookFields?.relatedProducts?.nodes?.map((n: any) => n.slug) || [];
  const products = productSlugs.length > 0 ? await getProductsBySlugs(productSlugs) : [];
  
  // Các bộ sưu tập khác
  const allGuides = await getLookbooks();
  const otherGuides = allGuides.filter(g => g.slug !== guide.slug).slice(0, 3);

  // Fallback data
  const imageUrl = guide.featuredImage?.node?.sourceUrl || guide.lookbookFields?.thumbnailImage?.node?.sourceUrl || "https://images.unsplash.com/photo-1594938298596-8809ff8f9a94?q=80&w=1200&h=1600&auto=format&fit=crop";
  // Remove HTML tags from content if needed for description, or render it as HTML. 
  // The content has <p> tags. We can strip tags or use dangerouslySetInnerHTML
  const cleanDescription = guide.content ? guide.content.replace(/(<([^>]+)>)/gi, "") : "Mô tả chi tiết đang được cập nhật.";

  return (
    <main className="min-h-screen bg-white">
      {/* Nửa trên: 2 Cột */}
      <div className="flex flex-col lg:flex-row min-h-[calc(100vh-80px)]">
        
        {/* Cột trái: Thông tin và Sản phẩm */}
        <div className="w-full lg:w-1/2 flex flex-col justify-start px-6 md:px-16 lg:px-24 pt-12 lg:pt-16 pb-16 lg:pb-24 order-2 lg:order-1 border-r border-gray-100 bg-[#fafafa] lg:bg-white">
          <Link href="/kham-pha/cam-nang" className="inline-flex items-center text-lg font-sans text-gray-500 hover:text-gray-900 transition-colors mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Trở lại Lookbook
          </Link>

          <span className="text-[11px] uppercase tracking-[0.2em] text-gray-500 mb-6 block">/ Bộ trang phục /</span>
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-gray-900 leading-[1.2] mb-6">
            {guide.title}
          </h1>
          <p className="text-[15px] text-gray-600 leading-relaxed mb-12 max-w-lg">
            {cleanDescription}
          </p>

          <div className="w-full h-[1px] bg-gray-200 mb-12"></div>

          <h3 className="text-[11px] uppercase tracking-[0.2em] text-gray-900 mb-8 font-medium">Sản phẩm trong bộ trang phục</h3>
          
          <div className="space-y-6">
            {products.length > 0 ? (
              products.map((product) => {
                const isOutOfStock = product.stockStatus === 'OUT_OF_STOCK';
                return (
                  <Link 
                    key={product.databaseId || product.slug} 
                    href={product.href || `/product/${product.slug}`}
                    className={`flex items-center gap-6 group p-4 -ml-4 transition-colors rounded-lg ${isOutOfStock ? '' : 'hover:bg-gray-50'}`}
                  >
                    <div className={`w-24 h-32 relative bg-gray-100 flex-shrink-0 overflow-hidden ${isOutOfStock ? 'opacity-50 grayscale' : ''}`}>
                      <Image
                        src={product.image?.sourceUrl || "https://images.unsplash.com/photo-1593030761757-71fae4630b14?q=80&w=200&h=250&auto=format&fit=crop"}
                        alt={product.name}
                        fill
                        className={`object-cover transition-transform duration-500 ${isOutOfStock ? '' : 'group-hover:scale-105'}`}
                      />
                    </div>
                    <div className="flex flex-col">
                      <h4 className="font-sans text-xl text-gray-900 mb-2 group-hover:text-black transition-colors line-clamp-2">
                        {product.name}
                      </h4>
                      <p className="text-[14px] text-gray-500 font-medium">
                        {product.price}
                      </p>
                      
                      {isOutOfStock && (
                        <p className="text-red-500 text-[11px] font-medium mt-1 uppercase tracking-wider">
                          Đã hết hàng
                        </p>
                      )}
                      
                      <span className="text-[11px] uppercase tracking-[0.1em] text-gray-400 mt-4 border-b border-transparent group-hover:border-gray-900 group-hover:text-gray-900 w-fit pb-0.5 transition-all">
                        Xem chi tiết
                      </span>
                    </div>
                  </Link>
                );
              })
            ) : (
              <p className="text-gray-500 text-lg">Hiện chưa có sản phẩm nào cho bộ trang phục này.</p>
            )}
          </div>
        </div>

        {/* Cột phải: Hình ảnh mẫu */}
        <div className="w-full lg:w-1/2 order-1 lg:order-2">
          <div className="relative w-full h-[60vh] lg:h-screen lg:sticky lg:top-0">
            <Image
              src={imageUrl}
              alt={guide.title}
              fill
              className="object-cover object-center"
              priority
            />
          </div>
        </div>
      </div>

      {/* Phần dưới: Gợi ý khác */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 py-24 md:py-32">
        <div className="flex items-center justify-between mb-12">
          <h2 className="font-serif text-4xl md:text-5xl text-gray-900">Gợi ý khác</h2>
          <Link href="/kham-pha/cam-nang" className="text-[11px] uppercase tracking-[0.1em] text-gray-500 hover:text-gray-900 border-b border-gray-300 hover:border-gray-900 pb-1 transition-all">
            Xem tất cả
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {otherGuides.map((other) => (
            <Link 
              key={other.slug} 
              href={`/kham-pha/cam-nang/${other.slug}`}
              className="group flex flex-col cursor-pointer"
            >
              <div className="relative overflow-hidden bg-gray-100 aspect-[3/4] mb-6">
                <Image
                  src={other.lookbookFields?.thumbnailImage?.node?.sourceUrl || "https://images.unsplash.com/photo-1594938298596-8809ff8f9a94?q=80&w=600&h=800&auto=format&fit=crop"}
                  alt={other.title}
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
              <div className="flex flex-col items-center text-center">
                <h3 className="font-serif text-2xl md:text-3xl text-gray-900 mb-2 group-hover:text-black transition-colors">
                  {other.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}

import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getLookbookCategories, getLookbooksByCategorySlug } from "@/lib/api";
import { ArrowLeft } from "lucide-react";

export const revalidate = 60;

export async function generateStaticParams() {
  const categories = await getLookbookCategories();
  if (!categories || categories.length === 0) {
    return [{ categorySlug: 'thoi-trang-cong-so' }];
  }
  return categories.map((cat) => ({
    categorySlug: cat.slug,
  }));
}

export default async function LookbookCategoryDetailPage({
  params,
}: {
  params: Promise<{ categorySlug: string }>;
}) {
  const { categorySlug } = await params;
  const categories = await getLookbookCategories();
  const currentCategory = categories.find((c) => c.slug === categorySlug) || {
    name: categorySlug.replace(/-/g, ' '),
    slug: categorySlug,
    description: "Bộ sưu tập trang phục và phong cách thời trang nam cao cấp.",
  };

  const lookbooks = await getLookbooksByCategorySlug(categorySlug);

  return (
    <main className="min-h-screen bg-white pt-24 pb-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        
        {/* Back Link & Breadcrumbs */}
        <div className="mb-8">
          <Link
            href="/kham-pha/cam-nang"
            className="inline-flex items-center text-6xl uppercase tracking-[0.15em] text-gray-500 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Tất cả danh mục Cẩm nang
          </Link>
        </div>

        {/* Category Header */}
        <div className="text-center mb-16 md:mb-20">
          <span className="text-[15px] uppercase tracking-[0.25em] text-[#888] font-medium mb-3 block">
            Bộ sưu tập theo chủ đề
          </span>
          <h1 className="font-serif text-6xl md:text-6xl text-gray-900 capitalize leading-[1.2] mb-6">
            {currentCategory.name}
          </h1>
          {currentCategory.description && (
            <p className="max-w-2xl mx-auto text-[19px] md:text-6xl text-gray-600 leading-relaxed">
              {currentCategory.description}
            </p>
          )}
        </div>

        {/* Lookbooks Grid */}
        {lookbooks.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-10">
            {lookbooks.map((guide) => (
              <Link 
                key={guide.slug} 
                href={`/kham-pha/cam-nang/${guide.slug}`}
                className="group flex flex-col cursor-pointer"
              >
                <div className="relative overflow-hidden bg-gray-100 aspect-[3/4]">
                  <Image
                    src={guide.featuredImage?.node?.sourceUrl || guide.lookbookFields?.thumbnailImage?.node?.sourceUrl || "https://images.unsplash.com/photo-1594938298596-8809ff8f9a94?q=80&w=600&h=800&auto=format&fit=crop"}
                    alt={guide.title}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  {/* Dark overlay that deepens on hover */}
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/50 transition-colors duration-500"></div>
                  
                  {/* Text inside image */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-6 z-10">
                    <h3 className="font-serif text-6xl md:text-6xl mb-4 drop-shadow-md group-hover:scale-105 transition-transform duration-500">
                      {guide.title}
                    </h3>
                    <span className="text-[15px] uppercase tracking-[0.15em] border-b border-transparent group-hover:border-white pb-1 transition-all duration-500 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0">
                      Khám phá ngay
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="py-20 text-center border border-dashed border-gray-200">
            <h3 className="font-serif text-6xl text-gray-800 mb-2">Chưa có bài viết nào trong danh mục này.</h3>
            <p className="text-gray-500 text-6xl">Các bộ sưu tập mới sẽ sớm được cập nhật.</p>
          </div>
        )}

      </div>
    </main>
  );
}

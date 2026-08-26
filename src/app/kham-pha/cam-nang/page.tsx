import Image from "next/image";
import Link from "next/link";
import { getLookbookCategories, getLookbooks } from "@/lib/api";

export async function generateMetadata() {
  const lookbooks = await getLookbooks();
  const latestLookbook = lookbooks.length > 0 ? lookbooks[0] : null;
  const imageUrl = latestLookbook?.featuredImage?.node?.sourceUrl || latestLookbook?.lookbookFields?.thumbnailImage?.node?.sourceUrl;

  const title = "Cẩm nang phối đồ";
  const description = "Khám phá các danh mục phong cách phối đồ và bộ sưu tập thời trang nam thượng lưu từ Barishidi Paris.";

  return {
    title: title,
    description: description,
    openGraph: {
      title: title,
      description: description,
      url: "/kham-pha/cam-nang",
      type: "website",
      images: imageUrl ? [{ url: imageUrl, width: 1200, height: 630, alt: title }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: title,
      description: description,
      images: imageUrl ? [imageUrl] : undefined,
    }
  };
}

export const revalidate = 60; // SSG revalidation

export default async function StyleGuideCategoriesPage() {
  const categories = await getLookbookCategories();

  return (
    <main className="min-h-screen bg-white pt-24 pb-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        
        {/* Page Header */}
        <div className="text-center mb-16 md:mb-24">
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#888] font-medium mb-3 block">
            Barishidi Style Guide
          </span>
          <h1 className="font-serif text-3xl md:text-5xl lg:text-6xl text-gray-900 leading-[1.2] mb-6">
            Cẩm nang phối đồ
          </h1>
          <p className="max-w-2xl mx-auto text-[15px] md:text-base text-gray-600 leading-relaxed">
            Khám phá các chủ đề phong cách thời trang nam đẳng cấp, được tuyển chọn kỹ lưỡng bởi các chuyên gia phong cách của Barishidi Paris.
          </p>
        </div>

        {/* Categories Grid (Hiển thị các Danh mục Lookbook từ WordPress dạng Card giống Lookbook) */}
        {categories.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-10">
            {categories.map((category) => (
              <Link 
                key={category.id || category.slug} 
                href={`/kham-pha/cam-nang/danh-muc/${category.slug}`}
                className="group flex flex-col cursor-pointer"
              >
                <div className="relative overflow-hidden bg-gray-100 aspect-[3/4]">
                  <Image
                    src={category.imageUrl || "https://images.unsplash.com/photo-1594938298596-8809ff8f9a94?q=80&w=600&h=800&auto=format&fit=crop"}
                    alt={category.name}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  {/* Dark overlay that deepens on hover */}
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/50 transition-colors duration-500"></div>
                  
                  {/* Text inside image */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-6 z-10">
                    <h3 className="font-serif text-4xl md:text-5xl mb-4 drop-shadow-md group-hover:scale-105 transition-transform duration-500">
                      {category.name}
                    </h3>
                    <span className="text-[11px] uppercase tracking-[0.15em] border-b border-transparent group-hover:border-white pb-1 transition-all duration-500 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0">
                      Khám phá ngay
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="relative w-full aspect-[4/3] md:aspect-[21/9] lg:aspect-[2.5/1] overflow-hidden bg-gray-100">
            <Image
              src="/images/banner-phong-cach-phoi-do.webp"
              alt="Cẩm nang phối đồ"
              fill
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/30"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-6 z-10">
              <h3 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-4 drop-shadow-md">
                Bộ sưu tập sắp ra mắt
              </h3>
              <p className="text-lg md:text-xl text-gray-200 max-w-lg">
                Các chuyên gia thời trang của chúng tôi đang chuẩn bị những phong cách mới nhất. Xin vui lòng quay lại sau!
              </p>
            </div>
          </div>
        )}

      </div>
    </main>
  );
}


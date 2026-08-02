import Image from "next/image";
import Link from "next/link";
import { getLookbookCategories } from "@/lib/api";

export const metadata = {
  title: "Cẩm nang phối đồ | Barishidi Paris",
  description: "Khám phá các danh mục phong cách phối đồ và bộ sưu tập thời trang nam thượng lưu từ Barishidi Paris.",
};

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

        {/* Categories Grid (Chỉ hiển thị các Category lớn) */}
        {categories.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {categories.map((category) => (
              <Link 
                key={category.id || category.slug} 
                href={`/kham-pha/cam-nang/danh-muc/${category.slug}`}
                className="group relative flex flex-col overflow-hidden bg-gray-50 border border-gray-100 hover:border-gray-300 transition-all duration-500 shadow-sm hover:shadow-md"
              >
                {/* Category Image Banner */}
                <div className="relative w-full aspect-[16/10] md:aspect-[4/3] overflow-hidden bg-gray-100">
                  <Image
                    src={category.imageUrl || "https://images.unsplash.com/photo-1594938298596-8809ff8f9a94?q=80&w=800&h=600&auto=format&fit=crop"}
                    alt={category.name}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  {/* Subtle gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                  
                  {/* Top Badge */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="bg-black/60 backdrop-blur-sm text-[#fffaf2] text-[10px] uppercase tracking-[0.2em] px-3 py-1.5 font-medium border border-white/10">
                      Danh mục
                    </span>
                  </div>

                  {/* Title and Action inside Banner Bottom */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 text-white z-10">
                    <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl mb-2 drop-shadow-md group-hover:translate-x-1 transition-transform duration-300">
                      {category.name}
                    </h2>
                    {category.description && (
                      <p className="text-gray-200 text-sm md:text-[15px] line-clamp-2 mb-4 drop-shadow font-light max-w-xl">
                        {category.description}
                      </p>
                    )}
                    
                    <div className="flex items-center gap-3 text-[12px] uppercase tracking-[0.15em] font-medium text-white/90 group-hover:text-white pt-2">
                      <span className="border-b border-white pb-0.5">Khám phá bộ sưu tập</span>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="group-hover:translate-x-1.5 transition-transform duration-300">
                        <path d="M5 12h14M12 5l7 7-7 7"/>
                      </svg>
                    </div>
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
              <h3 className="font-serif text-2xl md:text-3xl lg:text-4xl mb-4 drop-shadow-md">
                Bộ sưu tập sắp ra mắt
              </h3>
              <p className="text-sm md:text-base text-gray-200 max-w-lg">
                Các chuyên gia thời trang của chúng tôi đang chuẩn bị những phong cách mới nhất. Xin vui lòng quay lại sau!
              </p>
            </div>
          </div>
        )}

      </div>
    </main>
  );
}


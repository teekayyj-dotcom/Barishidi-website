import Image from "next/image";
import Link from "next/link";
import { getLookbooks } from "@/lib/api";

export const metadata = {
  title: "Cẩm nang phối đồ | Barishidi Paris",
  description: "Khám phá các bộ sưu tập và phong cách phối đồ đẳng cấp từ Barishidi Paris.",
};

export const revalidate = 60; // SSG revalidation

export default async function StyleGuideGalleryPage() {
  const guides = await getLookbooks();

  return (
    <main className="min-h-screen bg-white pt-24 pb-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        
        {/* Header */}
        <div className="text-center mb-16 md:mb-24">
          <h1 className="font-serif text-3xl md:text-5xl lg:text-6xl text-gray-900 leading-[1.2] mb-6">
            Cẩm nang phối đồ
          </h1>
          <p className="max-w-2xl mx-auto text-[15px] md:text-base text-gray-600 leading-relaxed">
            Khám phá những phong cách thời trang nam đẳng cấp và tinh tế, được tuyển chọn kỹ lưỡng bởi các chuyên gia thời trang của Barishidi Paris.
          </p>
        </div>

        {/* Grid Gallery */}
        {guides.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-10">
            {guides.map((guide) => (
              <Link 
                key={guide.slug} 
                href={`/kham-pha/cam-nang/${guide.slug}`}
                className="group flex flex-col cursor-pointer"
              >
                <div className="relative overflow-hidden bg-gray-100 aspect-[3/4]">
                  <Image
                    src={guide.lookbookFields?.thumbnailImage?.node?.sourceUrl || "https://images.unsplash.com/photo-1594938298596-8809ff8f9a94?q=80&w=600&h=800&auto=format&fit=crop"}
                    alt={guide.title}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  {/* Dark overlay that deepens on hover */}
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/50 transition-colors duration-500"></div>
                  
                  {/* Text inside image */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-6 z-10">
                    <h3 className="font-serif text-2xl md:text-3xl mb-4 drop-shadow-md group-hover:scale-105 transition-transform duration-500">
                      {guide.title}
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
              src="/images/banner-phong-cach-phoi-do.jpeg"
              alt="Cẩm nang phối đồ"
              fill
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/20"></div>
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

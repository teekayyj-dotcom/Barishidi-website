import Image from "next/image";
import Link from "next/link";
import { getAllStyleGuides } from "@/lib/style-guides";

export const metadata = {
  title: "Cẩm nang phối đồ | Barishidi Paris",
  description: "Khám phá các bộ sưu tập và phong cách phối đồ đẳng cấp từ Barishidi Paris.",
};

export default function StyleGuideGalleryPage() {
  const guides = getAllStyleGuides();

  return (
    <main className="min-h-screen bg-white pt-24 pb-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        
        {/* Header */}
        <div className="text-center mb-16 md:mb-24">
          <span className="text-[11px] uppercase tracking-[0.2em] text-gray-500 mb-6 block">/ Lookbook /</span>
          <h1 className="font-serif text-3xl md:text-5xl lg:text-6xl text-gray-900 leading-[1.2] mb-6">
            Cẩm nang phối đồ
          </h1>
          <p className="max-w-2xl mx-auto text-[15px] md:text-base text-gray-600 leading-relaxed">
            Khám phá những phong cách thời trang nam đẳng cấp và tinh tế, được tuyển chọn kỹ lưỡng bởi các chuyên gia thời trang của Barishidi Paris.
          </p>
        </div>

        {/* Masonry/Grid Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {guides.map((guide, index) => (
            <Link 
              key={guide.id} 
              href={`/kham-pha/cam-nang/${guide.id}`}
              className={`group flex flex-col cursor-pointer ${index % 3 === 1 ? 'md:mt-16' : ''}`}
            >
              <div className="relative overflow-hidden bg-gray-100 aspect-[3/4] mb-6">
                <Image
                  src={guide.thumbnailUrl}
                  alt={guide.title}
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500"></div>
              </div>
              
              <div className="flex flex-col items-center text-center">
                <h3 className="font-serif text-xl md:text-2xl text-gray-900 mb-3 group-hover:text-black transition-colors">
                  {guide.title}
                </h3>
                <span className="text-[11px] uppercase tracking-[0.1em] text-gray-500 border-b border-gray-300 pb-1 group-hover:border-gray-900 transition-colors">
                  Khám phá ngay
                </span>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </main>
  );
}

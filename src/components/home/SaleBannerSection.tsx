import Link from "next/link";
import { cn } from "@/lib/utils";

interface SaleBannerSectionProps {
  bannerInfo?: {
    title: string;
    content: string;
    image: string | null;
    mobileImage?: string | null;
  } | null;
}

export function SaleBannerSection({ bannerInfo }: SaleBannerSectionProps) {
  // Use WP content if available, otherwise use defaults
  const title = bannerInfo?.title || "End of season sale";
  // The WP content comes back as HTML string, we can extract text or render it directly.
  // For safety and layout, we'll try to strip tags or use it carefully.
  // We'll just render it as dangerouslySetInnerHTML if it exists.
  
  const defaultSubtitle = "Cơ hội sở hữu những thiết kế đẳng cấp từ Barishidi Paris với mức giá ưu đãi đặc biệt.";
  const desktopImage = bannerInfo?.image || "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=1600&auto=format&fit=crop";
  const mobileImage = bannerInfo?.mobileImage || desktopImage;

  return (
    <section className="relative w-full min-h-[100vh] md:h-[100vh] flex flex-col justify-center bg-black text-[#fffaf2] overflow-hidden">
      
      {/* Desktop Background Image */}
      <div className="hidden md:flex absolute inset-0 w-full h-full items-center justify-center">
        <img 
          src={desktopImage} 
          alt={title} 
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Desktop Banner Content Overlay */}
      <div className="hidden md:flex absolute inset-0 z-10 w-full h-full flex-col items-start justify-end pb-24 px-8 lg:px-12 text-left text-white pointer-events-none bg-gradient-to-t from-black/80 via-black/20 to-transparent">
        <div className="pointer-events-auto max-w-xl">
          <h2 className="font-serif text-3xl lg:text-4xl font-normal tracking-normal mb-4 drop-shadow-md">
            {title}
          </h2>
          
          {bannerInfo?.content ? (
            <div 
              className="font-sans text-[16px] text-[#e5e5e5] mb-6 leading-relaxed drop-shadow-md"
              dangerouslySetInnerHTML={{ __html: bannerInfo.content }}
            />
          ) : (
            <p className="font-sans text-[16px] text-[#e5e5e5] mb-6 leading-relaxed drop-shadow-md">
              {defaultSubtitle}
            </p>
          )}
          
          <Link 
            href="/collections/sale" 
            className="berluti-link text-white font-serif text-[22px] border-b border-white/80 hover:border-white pb-1 no-underline transition-all duration-300 inline-block w-fit uppercase tracking-[0.1em] drop-shadow-md"
          >
            Khám phá ngay
          </Link>
        </div>
      </div>

      {/* Mobile Stacked Content */}
      <div className="md:hidden flex flex-col w-full items-center justify-center px-4 py-12 text-center text-white relative z-10">
        <div className="w-full mb-6">
          <h2 className="font-serif text-4xl font-normal tracking-wide drop-shadow-lg">
            {title}
          </h2>
        </div>
        
        <div className="relative w-full h-[30vh] mb-8 overflow-hidden">
          <img 
            src={mobileImage} 
            alt={title} 
            className="w-full h-full object-cover block"
          />
        </div>
        
        <div className="w-full flex flex-col items-center">
          {bannerInfo?.content ? (
            <div 
              className="font-sans text-[17px] text-[#e5e5e5] mb-6 leading-relaxed drop-shadow-md"
              dangerouslySetInnerHTML={{ __html: bannerInfo.content }}
            />
          ) : (
            <p className="font-sans text-[17px] text-[#e5e5e5] mb-6 leading-relaxed drop-shadow-md">
              {defaultSubtitle}
            </p>
          )}
          
          <Link 
            href="/collections/sale" 
            className="berluti-link text-white font-serif text-[18px] border-b border-white/80 hover:border-white pb-1 no-underline transition-all duration-300 inline-block w-fit uppercase tracking-[0.1em] drop-shadow-md"
          >
            Khám phá ngay
          </Link>
        </div>
      </div>
    </section>
  );
}

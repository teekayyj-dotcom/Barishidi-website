import Link from "next/link";
import { cn } from "@/lib/utils";

interface SaleBannerSectionProps {
  bannerInfo?: {
    title: string;
    content: string;
    image: string | null;
    mobileImage?: string | null;
    buttonText?: string | null;
    buttonLink?: string | null;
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
  const buttonText = bannerInfo?.buttonText || "Khám phá ngay";
  const buttonLink = bannerInfo?.buttonLink || "/collections/sale";

  return (
    <section className="relative w-full h-[100vh] flex flex-col justify-center bg-[#171717] text-[#fffaf2] overflow-hidden">
      <div className="absolute inset-0 w-full h-full">
        {/* Desktop Image */}
        <img 
          src={desktopImage} 
          alt={title} 
          className="absolute inset-0 w-full h-full object-cover hidden md:block"
        />
        {/* Mobile Image */}
        <img 
          src={mobileImage} 
          alt={title} 
          className="absolute inset-0 w-full h-full object-cover block md:hidden"
        />
      </div>

      
      {/* Banner Content Overlay */}
      <div className="absolute inset-0 z-10 w-full h-full flex flex-col items-start justify-end pb-16 md:pb-24 px-4 md:px-8 lg:px-12 text-left text-white pointer-events-none bg-gradient-to-t from-black/80 via-black/30 to-transparent">
        <div className="pointer-events-auto max-w-xl drop-shadow-md">
          <h2 className="font-serif text-3xl md:text-3xl lg:text-4xl font-normal tracking-wide mb-4">
            {title}
          </h2>
          
          {bannerInfo?.content ? (
            <div 
              className="font-sans text-[15px] md:text-[16px] text-[#e5e5e5] mb-6 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: bannerInfo.content }}
            />
          ) : (
            <p className="font-sans text-[15px] md:text-[16px] text-[#e5e5e5] mb-6 leading-relaxed">
              {defaultSubtitle}
            </p>
          )}
          
          <Link 
            href={buttonLink} 
            className="berluti-link text-white font-serif text-[18px] md:text-[22px] border-b border-white/80 hover:border-white pb-1 no-underline transition-all duration-300 inline-block w-fit uppercase tracking-[0.1em]"
          >
            {buttonText}
          </Link>
        </div>
      </div>
    </section>
  );
}

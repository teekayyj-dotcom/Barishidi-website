import Link from "next/link";
import { cn } from "@/lib/utils";

interface SaleBannerSectionProps {
  bannerInfo?: {
    title: string;
    content: string;
    image: string | null;
  } | null;
}

export function SaleBannerSection({ bannerInfo }: SaleBannerSectionProps) {
  // Use WP content if available, otherwise use defaults
  const title = bannerInfo?.title || "End of season sale";
  // The WP content comes back as HTML string, we can extract text or render it directly.
  // For safety and layout, we'll try to strip tags or use it carefully.
  // We'll just render it as dangerouslySetInnerHTML if it exists.
  
  const defaultSubtitle = "Cơ hội sở hữu những thiết kế đẳng cấp từ Barishidi Paris với mức giá ưu đãi đặc biệt.";
  const image = bannerInfo?.image || "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=1600&auto=format&fit=crop";

  return (
    <section className="relative w-full h-[100vh] flex flex-col justify-center bg-[#171717] text-[#fffaf2] overflow-hidden">
      <div className="absolute inset-0 w-full h-full">
        <img 
          src={image} 
          alt={title} 
          className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/80 via-[#171717]/30 to-transparent"></div>
      </div>

      
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 text-center flex flex-col items-center justify-center">
        <h2 className="font-serif text-[32px] md:text-[48px] lg:text-[64px] uppercase tracking-wider mb-6 drop-shadow-lg">
          {title}
        </h2>
        
        {bannerInfo?.content ? (
          <div 
            className="font-sans text-[15px] md:text-[18px] text-[#a3a3a3] max-w-2xl mx-auto mb-10 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: bannerInfo.content }}
          />
        ) : (
          <p className="font-sans text-[15px] md:text-[18px] text-[#a3a3a3] max-w-2xl mx-auto mb-10 leading-relaxed">
            {defaultSubtitle}
          </p>
        )}
        
        <Link 
          href="/collections/sale" 
          className="inline-block border border-white/80 px-8 py-4 text-[13px] uppercase tracking-[0.15em] font-sans hover:bg-white hover:text-black transition-colors duration-300 backdrop-blur-sm"
        >
          Khám phá ngay
        </Link>
      </div>
    </section>
  );
}

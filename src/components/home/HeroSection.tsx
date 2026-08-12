import Image from "next/image";
import Link from "next/link";
import { getAllCategories } from "@/lib/api";

export async function HeroSection() {
  const categories = await getAllCategories();

  // Ưu tiên tìm category có slug dành riêng cho hero banner, nếu không có thì lấy category đầu tiên có ảnh
  let heroCategory = categories.find(c =>
    c.slug === 'hero-banner' ||
    c.slug === 'bo-suu-tap-moi'
  );

  if (!heroCategory) {
    heroCategory = categories.find(c => c.imageUrl !== null);
  }

  const bgImage = heroCategory?.imageUrl || "/images/hero-banner.png";
  const title = heroCategory?.name || "Bộ sưu tập Xuân - Hè 2026";
  const href = heroCategory ? `/collections/${heroCategory.slug}` : "#";

  return (
    <>
      {/* Background (Sticky Parallax Layer) */}
      <div className="sticky top-0 h-screen w-full z-0 overflow-hidden">
        <img
          src={bgImage}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Dark overlay gradient from bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
      </div>

      {/* Hero Content (Scrolling Layer) */}
      <div className="relative z-10 -mt-[100vh] w-full h-screen flex flex-col items-start justify-end pb-16 md:pb-24 px-4 md:px-8 lg:px-12 text-left text-white pointer-events-none">
        <div className="pointer-events-auto">
          <h1 className="font-serif text-6xl md:text-6xl lg:text-6xl font-normal tracking-normal mb-4">
            {title}
          </h1>
          <Link
            href={href}
            id="hero-cta"
            className="berluti-link text-white font-serif text-[22px] md:text-[26px] border-b border-white/80 hover:border-white pb-1 no-underline transition-all duration-300 inline-block w-fit"
          >
            Khám phá ngay
          </Link>
        </div>
      </div>
    </>
  );
}

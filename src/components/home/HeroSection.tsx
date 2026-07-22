import Image from "next/image";
import Link from "next/link";

export function HeroSection() {
  return (
    <section id="hero-section" className="relative w-full h-screen overflow-hidden snap-start">
      <Image
        src="/images/hero-banner.png"
        alt="Berluti Fall Winter Collection — Leather jacket editorial"
        fill
        className="object-cover object-center"
        priority
        sizes="100vw"
      />

      {/* Dark overlay gradient from bottom */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />

      {/* Hero Content */}
      <div className="absolute inset-0 flex flex-col items-start justify-end pb-16 md:pb-24 px-4 md:px-8 lg:px-12 text-left text-white">
        <h1 className="font-serif text-xl md:text-3xl lg:text-4xl font-normal tracking-normal mb-4">
          Bộ sưu tập Xuân - Hè 2026
        </h1>
        <Link
          href="#"
          id="hero-cta"
          className="berluti-link text-white font-serif text-[18px] md:text-[22px] border-b border-white/80 hover:border-white pb-1 no-underline transition-all duration-300 inline-block w-fit"
        >
          Khám phá ngay
        </Link>
      </div>
    </section>
  );
}

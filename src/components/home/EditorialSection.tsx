import Image from "next/image";
import Link from "next/link";

export function EditorialSection() {
  return (
    <section id="editorial-section" className="berluti-section-spacing">
      <div className="flex flex-col md:flex-row min-h-[60vh]">
        {/* Image Side */}
        <div className="relative w-full md:w-1/2 h-[50vh] md:h-auto">
          <Image
            src="/images/editorial-artisan.png"
            alt="Artisan crafting a delicate pastry — Dans les pas de Yann Couvreur"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        {/* Text Side */}
        <div className="flex flex-col items-center justify-center w-full md:w-1/2 py-16 md:py-0 px-8 md:px-16 lg:px-24 bg-[var(--berluti-warm-gray)]">
          <div className="max-w-md text-center">
            <h2 className="font-serif text-2xl md:text-3xl lg:text-[2.5rem] font-light tracking-[0.02em] mb-6 leading-tight">
              Dans les pas de...
              <br />
              Yann Couvreur
            </h2>
            <p className="text-[13px] md:text-[14px] leading-[1.8] text-[#666] mb-8">
              Parisian celebrity pastry-chef Yann Couvreur shares two qualities
              with the Maison&apos;s artisans — a dedication to excellence and a
              penchant for surprising you. Here he opens up about his deep
              admiration for craftsmanship in all its forms.
            </p>
            <Link href="#" className="berluti-link">
              Discover the article
            </Link>
          </div>
        </div>
      </div>

      {/* Patina CTA */}
      <div className="text-center py-16 md:py-20 px-6">
        <Link
          href="#"
          id="patina-cta"
          className="inline-block font-serif text-xl md:text-2xl lg:text-3xl font-light tracking-[0.03em] hover:opacity-60 transition-opacity group"
        >
          Discover the art of the Patina
          <span className="block w-0 group-hover:w-full h-px bg-black transition-all duration-500 mt-2" />
        </Link>
      </div>
    </section>
  );
}

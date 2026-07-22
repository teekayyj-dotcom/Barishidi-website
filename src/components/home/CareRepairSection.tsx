import Image from "next/image";
import Link from "next/link";

export function CareRepairSection() {
  return (
    <section id="care-repair-section" className="relative overflow-hidden">
      <Link href="#" className="group block">
        <div className="relative h-[60vh] md:h-[70vh]">
          <Image
            src="/images/care-repair.png"
            alt="Berluti artisan carefully polishing leather shoes — Care & Repair services"
            fill
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            sizes="100vw"
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

          {/* Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-end pb-16 md:pb-24 px-6 text-center text-white">
            <h2 className="font-serif text-2xl md:text-4xl lg:text-5xl font-light tracking-[0.03em] mb-4">
              Explore the Care & Repair
            </h2>
            <span className="berluti-link text-white border-b border-white/60 hover:border-white pb-1 text-[12px] no-underline">
              Discover our expertise
            </span>
          </div>
        </div>
      </Link>
    </section>
  );
}

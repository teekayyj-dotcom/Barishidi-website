"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/common/icons";
import { Product, ProductCard } from "@/components/product/ProductCard";
const PRODUCTS: Product[] = [
  {
    name: "Makore Slim Andy Compact Wallet",
    material: "Venezia Calf Leather",
    price: "₫ 37,708,700",
    image: "/images/product-wallet.png",
    href: "#",
    color: "Cacao Intenso",
  },
  {
    name: "Andy Crossbody Messenger",
    material: "Venezia Calf Leather",
    price: "₫ 162,234,700",
    image: "/images/product-messenger.png",
    href: "#",
    color: "Cacao Intenso",
  },
  {
    name: "Imbuia Andy Card Holder",
    material: "Venezia Calf Leather",
    price: "₫ 30,254,600",
    image: "/images/product-cardholder.png",
    href: "#",
    color: "Cacao Intenso",
  },
  {
    name: "Andy Messenger Briefcase",
    material: "Venezia Calf Leather",
    price: "₫ 181,966,000",
    image: "/images/product-briefcase.png",
    href: "#",
    color: "Cacao Intenso",
  },
  {
    name: "Espace Andy Long Wallet",
    material: "Venezia Calf Leather",
    price: "₫ 52,616,700",
    image: "/images/product-wallet.png",
    href: "#",
    color: "Cacao Intenso",
  },
  {
    name: "Andy Flap Pouch",
    material: "Venezia Calf Leather",
    price: "₫ 85,940,600",
    image: "/images/product-messenger.png",
    href: "#",
    color: "Cacao Intenso",
  },
];

export function ProductCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 340;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="product-carousel"
      className="berluti-section-spacing bg-[var(--berluti-warm-gray)]"
    >
      {/* Section Header */}
      <div className="px-6 md:px-12 lg:px-20 mb-10">
        <p className="font-serif text-xl md:text-2xl lg:text-3xl font-light tracking-[0.02em] text-center max-w-2xl mx-auto leading-relaxed">
          A selection of Barishidi&apos;s finest pieces, exclusively tailored for
          your wardrobe.
        </p>
      </div>

      {/* Carousel */}
      <div className="relative">
        {/* Scroll Controls */}
        <button
          id="carousel-prev"
          onClick={() => scroll("left")}
          className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white/90 flex items-center justify-center hover:bg-white transition-colors shadow-sm"
          aria-label="Previous products"
        >
          <ChevronLeftIcon className="w-5 h-5" />
        </button>
        <button
          id="carousel-next"
          onClick={() => scroll("right")}
          className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white/90 flex items-center justify-center hover:bg-white transition-colors shadow-sm"
          aria-label="Next products"
        >
          <ChevronRightIcon className="w-5 h-5" />
        </button>

        {/* Scrollable Container */}
        <div
          ref={scrollRef}
          className="flex gap-4 md:gap-6 overflow-x-auto scrollbar-hide px-6 md:px-12 lg:px-20 snap-x snap-mandatory"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {PRODUCTS.map((product) => (
            <ProductCard 
              key={product.name} 
              product={product} 
              className="flex-shrink-0 w-[280px] md:w-[300px] snap-start" 
            />
          ))}
        </div>
      </div>
    </section>
  );
}


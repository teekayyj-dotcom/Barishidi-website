"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/common/icons";
import { Product, ProductCard } from "@/components/product/ProductCard";

interface ProductCarouselProps {
  products: Product[];
  hideDescription?: boolean;
}

export function ProductCarousel({ products, hideDescription = false }: ProductCarouselProps) {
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
      className={hideDescription ? "pt-2 pb-12 bg-background" : "berluti-section-spacing bg-background"}
    >
      {/* Section Header */}
      {!hideDescription && (
        <div className="px-6 md:px-12 lg:px-20 mb-10">
          <p className="font-serif text-6xl md:text-6xl lg:text-6xl font-light tracking-[0.02em] text-center max-w-2xl mx-auto leading-relaxed">
            A selection of Barishidi&apos;s finest pieces, exclusively tailored for
            your wardrobe.
          </p>
        </div>
      )}

      {/* Carousel */}
      <div className="relative max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20">
        {/* Scroll Controls */}
        <button
          id="carousel-prev"
          onClick={() => scroll("left")}
          className="absolute left-8 md:left-14 lg:left-24 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white/90 shadow-md flex items-center justify-center hover:bg-white transition-colors"
          aria-label="Previous products"
        >
          <ChevronLeftIcon className="w-5 h-5" />
        </button>
        <button
          id="carousel-next"
          onClick={() => scroll("right")}
          className="absolute right-8 md:right-14 lg:right-24 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white/90 shadow-md flex items-center justify-center hover:bg-white transition-colors"
          aria-label="Next products"
        >
          <ChevronRightIcon className="w-5 h-5" />
        </button>

        {/* Scrollable Container */}
        <div
          ref={scrollRef}
          className="flex gap-4 md:gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-4"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {products.map((product, index) => (
            <ProductCard 
              key={product.id || `${product.name}-${index}`} 
              product={product} 
              className="flex-shrink-0 w-[280px] md:w-[300px] snap-start" 
            />
          ))}
        </div>
      </div>
    </section>
  );
}


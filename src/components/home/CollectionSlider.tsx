"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const COLLECTIONS = [
  { id: "new", title: "Sản phẩm mới", image: "/images/category-shoes.png" },
  { id: "rtw", title: "Đồ may sẵn", image: "/images/category-readytowear.png" },
  { id: "shoes", title: "Giày", image: "/images/category-shoes.png" },
  { id: "leather", title: "Đồ da", image: "/images/category-bags.png" },
  { id: "accessories", title: "Phụ kiện", image: "/images/category-leather-goods.png" },
  { id: "gifts", title: "Quà tặng", image: "/images/category-gifts.png" },
  { id: "services", title: "Dịch vụ", image: "/images/category-readytowear.png" },
  { id: "explore", title: "Khám phá", image: "/images/category-shoes.png" },
];

export function CollectionSlider() {
  const container = useRef<HTMLElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Drag state
  const dragStartX = useRef<number | null>(null);
  const dragCurrentX = useRef<number | null>(null);
  const SWIPE_THRESHOLD = 50;

  const { contextSafe } = useGSAP({ scope: container });

  const goToSlide = contextSafe((newIndex: number) => {
    if (isAnimating || newIndex === currentIndex) return;
    setIsAnimating(true);

    const slides = gsap.utils.toArray(".collection-slide") as HTMLElement[];
    const currentSlide = slides[currentIndex];
    const nextSlide = slides[newIndex];

    // Determine direction
    let direction = newIndex > currentIndex ? 1 : -1;
    if (currentIndex === COLLECTIONS.length - 1 && newIndex === 0) direction = 1;
    if (currentIndex === 0 && newIndex === COLLECTIONS.length - 1) direction = -1;

    gsap.set(nextSlide, { 
      xPercent: 100 * direction, 
      zIndex: 10, 
      visibility: "visible", 
      opacity: 1 
    });
    gsap.set(currentSlide, { zIndex: 1 });

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set(currentSlide, { visibility: "hidden" });
        setCurrentIndex(newIndex);
        setIsAnimating(false);
      }
    });

    tl.to(nextSlide, { xPercent: 0, duration: 1.5, ease: "power4.inOut" }, 0);
    tl.to(currentSlide, { xPercent: -30 * direction, opacity: 0.3, duration: 1.5, ease: "power4.inOut" }, 0);

    const nextContent = nextSlide.querySelectorAll(".slide-content");
    tl.fromTo(
      nextContent,
      { x: direction * 40, opacity: 0 },
      { x: 0, opacity: 1, duration: 1.2, ease: "power3.out", stagger: 0.15 },
      0.8
    );
  });

  const nextSlide = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    goToSlide((currentIndex + 1) % COLLECTIONS.length);
  }, [currentIndex, goToSlide]);

  const prevSlide = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    goToSlide((currentIndex - 1 + COLLECTIONS.length) % COLLECTIONS.length);
  }, [currentIndex, goToSlide]);

  // Drag Handlers
  const handleDragStart = (clientX: number) => {
    dragStartX.current = clientX;
    dragCurrentX.current = clientX;
  };

  const handleDragMove = (clientX: number) => {
    if (dragStartX.current === null) return;
    dragCurrentX.current = clientX;
  };

  const handleDragEnd = () => {
    if (dragStartX.current === null || dragCurrentX.current === null) return;
    const deltaX = dragCurrentX.current - dragStartX.current;
    
    if (deltaX > SWIPE_THRESHOLD) {
      prevSlide(); // swiped right -> go to previous
    } else if (deltaX < -SWIPE_THRESHOLD) {
      nextSlide(); // swiped left -> go to next
    }
    
    dragStartX.current = null;
    dragCurrentX.current = null;
  };

  useEffect(() => {
    timerRef.current = setTimeout(() => {
      nextSlide();
    }, 5000);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [currentIndex, nextSlide]);

  return (
    <section 
      ref={container} 
      className="relative w-full h-screen overflow-hidden bg-[#111] snap-start select-none cursor-grab active:cursor-grabbing touch-pan-y"
      onMouseDown={(e) => handleDragStart(e.clientX)}
      onMouseMove={(e) => handleDragMove(e.clientX)}
      onMouseUp={handleDragEnd}
      onMouseLeave={handleDragEnd}
      onTouchStart={(e) => handleDragStart(e.touches[0].clientX)}
      onTouchMove={(e) => handleDragMove(e.touches[0].clientX)}
      onTouchEnd={handleDragEnd}
      onDragStart={(e) => e.preventDefault()}
    >
      {/* Slides */}
      {COLLECTIONS.map((collection, index) => (
        <div
          key={collection.id}
          className={cn(
            "collection-slide absolute inset-0 w-full h-full",
            index === 0 ? "visible z-10" : "invisible z-0"
          )}
        >
          <Image
            src={collection.image}
            alt={collection.title}
            fill
            className="object-cover pointer-events-none"
            priority={index === 0}
            draggable={false}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/10 pointer-events-none" />
          
          {/* Bottom Left Content */}
          <div className="absolute inset-0 flex flex-col items-start justify-end pb-16 md:pb-24 px-8 md:px-16 text-white pointer-events-none z-30">
            <h2 className="slide-content font-serif text-xl md:text-3xl lg:text-4xl font-normal tracking-normal mb-4">
              {collection.title}
            </h2>
            <Link
              href="#"
              className="slide-content berluti-link text-white font-serif text-[18px] md:text-[22px] border-b border-white/80 hover:border-white pb-1 no-underline transition-all duration-300 inline-block w-fit pointer-events-auto"
            >
              Khám phá thêm
            </Link>
          </div>
        </div>
      ))}

      {/* Side Navigation Arrows */}
      <div className="absolute top-1/2 -translate-y-1/2 left-2 md:left-6 flex items-center z-20 pointer-events-none">
        <button 
          onClick={(e) => { e.stopPropagation(); prevSlide(); }}
          className="w-10 h-10 bg-white/90 flex items-center justify-center hover:bg-white transition-colors shadow-sm text-black pointer-events-auto"
        >
          <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
        </button>
      </div>
      
      <div className="absolute top-1/2 -translate-y-1/2 right-2 md:right-6 flex items-center z-20 pointer-events-none">
        <button 
          onClick={(e) => { e.stopPropagation(); nextSlide(); }}
          className="w-10 h-10 bg-white/90 flex items-center justify-center hover:bg-white transition-colors shadow-sm text-black pointer-events-auto"
        >
          <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
        </button>
      </div>

      {/* Bottom Center Dashed Indicators */}
      <div className="absolute bottom-10 md:bottom-16 left-1/2 -translate-x-1/2 z-40 flex gap-3 md:gap-4 pointer-events-none">
        {COLLECTIONS.map((col, idx) => (
          <button
            key={col.id}
            onClick={(e) => {
              e.stopPropagation();
              if (timerRef.current) clearTimeout(timerRef.current);
              goToSlide(idx);
            }}
            className="h-8 flex items-center justify-center pointer-events-auto group p-1"
            aria-label={`Go to slide ${idx + 1}`}
          >
            <div 
              className={cn(
                "h-[3px] transition-all duration-500 ease-out",
                currentIndex === idx 
                  ? "w-12 md:w-20 bg-white" 
                  : "w-6 md:w-8 bg-white/50 group-hover:bg-white/80"
              )} 
            />
          </button>
        ))}
      </div>
    </section>
  );
}

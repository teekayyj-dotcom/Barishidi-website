"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface ProductGalleryProps {
  images: string[];
}

export function ProductGallery({ images }: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  if (!images || images.length === 0) return null;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setMousePos({ x, y });
  };

  return (
    <div className="flex flex-col-reverse md:flex-row justify-between flex-1 w-full gap-4 md:gap-8 lg:gap-12 py-8 md:py-12 min-w-0">
      {/* Thumbnails */}
      <div className="flex flex-row md:flex-col gap-3 overflow-x-auto md:overflow-y-auto max-h-[85vh] md:w-[80px] shrink-0 no-scrollbar pb-2 md:pb-0">
        {images.map((img, idx) => (
          <button
            key={idx}
            onClick={() => setSelectedIndex(idx)}
            className={cn(
              "relative w-[70px] md:w-full aspect-[2/3] bg-[#f5f5f5] shrink-0 overflow-hidden border transition-all duration-300",
              selectedIndex === idx ? "border-[#171717] opacity-100" : "border-transparent opacity-60 hover:opacity-100"
            )}
          >
            <Image
              src={img}
              alt={`Thumbnail ${idx + 1}`}
              fill
              className="object-cover"
              sizes="80px"
            />
          </button>
        ))}
      </div>

      <div className="flex-1 w-full flex justify-center items-start">
        <div 
          className={cn(
            "relative w-full md:w-auto h-auto md:h-[70vh] lg:h-[85vh] aspect-[2/3] bg-[#f5f5f5] overflow-hidden",
            isZoomed ? "cursor-zoom-out" : "cursor-zoom-in"
          )}
          onClick={(e) => {
            setIsZoomed(!isZoomed);
            if (!isZoomed) {
              handleMouseMove(e);
            }
          }}
          onMouseLeave={() => setIsZoomed(false)}
          onMouseMove={handleMouseMove}
        >
        <Image
          src={images[selectedIndex]}
          alt={`Product image ${selectedIndex + 1}`}
          fill
          className={cn(
            "object-cover transition-transform duration-200 ease-out",
            isZoomed ? "scale-[2]" : "scale-100"
          )}
          style={{
            transformOrigin: isZoomed ? `${mousePos.x}% ${mousePos.y}%` : 'center center',
          }}
          sizes="(max-width: 768px) 100vw, 50vw"
          priority
        />
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface ProductGalleryProps {
  images: string[];
}

export function ProductGallery({ images }: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  if (!images || images.length === 0) return null;

  return (
    <div className="flex flex-col-reverse md:flex-row justify-center gap-4 md:gap-8 py-8 md:py-12">
      {/* Thumbnails */}
      <div className="flex flex-row md:flex-col gap-3 overflow-x-auto md:overflow-y-auto md:h-[70vh] md:w-[80px] shrink-0 no-scrollbar pb-2 md:pb-0">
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

      <div className="relative w-full md:w-auto h-[70vh] md:aspect-[2/3] bg-[#f5f5f5] shrink-0">
        <Image
          src={images[selectedIndex]}
          alt={`Product image ${selectedIndex + 1}`}
          fill
          className="object-cover md:object-contain"
          sizes="(max-width: 768px) 100vw, 50vw"
          priority
        />
      </div>
    </div>
  );
}

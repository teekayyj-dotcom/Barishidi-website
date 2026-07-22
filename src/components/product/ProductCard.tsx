"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface Product {
  name: string;
  material: string;
  price: string;
  image: string;
  href: string;
  color: string;
}

interface ProductCardProps {
  product: Product;
  className?: string; // Optional className to allow overriding styles from parent (like Carousel or Grid)
}

export function ProductCard({ product, className }: ProductCardProps) {
  return (
    <Link
      href={product.href}
      className={cn("group flex flex-col", className)}
    >
      {/* Product Image */}
      <div className="relative aspect-square bg-white mb-4 overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-contain p-4 transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 300px"
        />
        {/* Wishlist Icon */}
        <button
          className="absolute top-3 right-3 p-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
          aria-label={`Add ${product.name} to wishlist`}
          onClick={(e) => {
            e.preventDefault();
            // Handle wishlist logic
          }}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
      </div>

      {/* Product Info */}
      <div className="space-y-1.5 flex-1 flex flex-col justify-end">
        <h3 className="text-[13px] font-medium tracking-[0.02em] leading-tight">
          {product.name}
        </h3>
        <p className="text-[11px] text-[#666] tracking-[0.05em]">
          {product.material}
        </p>
        <p className="text-[13px] font-normal tracking-[0.02em]">
          {product.price}
        </p>
        {/* Color Swatch */}
        <div className="flex items-center gap-2 pt-1">
          <span className="w-3 h-3 rounded-full bg-[#5c3a1e] border border-[#e5e5e5]" />
          <span className="text-[10px] text-[#999] tracking-[0.05em]">
            {product.color}
          </span>
        </div>
      </div>
    </Link>
  );
}

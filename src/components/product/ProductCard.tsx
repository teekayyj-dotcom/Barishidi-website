"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface ProductColor {
  name: string;
  code: string;
}

export interface Product {
  id?: string;
  name: string;
  material: string;
  price: string;
  image: string;
  href: string;
  colors?: ProductColor[];
  stockStatus?: string;
  isFeatured?: boolean;
}

interface ProductCardProps {
  product: Product;
  className?: string; // Optional className to allow overriding styles from parent (like Carousel or Grid)
}
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";

export function ProductCard({ product, className }: ProductCardProps) {
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToCart } = useCart();
  const isWishlisted = isInWishlist(product.id || product.name);

  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <Link
      href={product.href}
      className={cn("group flex flex-col", className)}
    >
      {/* Product Image */}
      <div className="relative aspect-[2/3] bg-[#f8f8f8] mb-4 overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover p-0 transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 300px"
        />
        {/* Out of Stock Badge */}
        {product.stockStatus === 'OUT_OF_STOCK' && (
          <div className="absolute top-3 left-3 bg-white/90 px-3 py-1.5 text-[10px] uppercase tracking-widest font-medium text-black z-10 border border-gray-100 shadow-sm">
            Hết hàng
          </div>
        )}

        {/* Wishlist Icon */}
        <button
          className={cn(
            "absolute top-3 right-3 p-2 bg-white/80 rounded-full transition-all z-10",
            isMounted && isWishlisted ? "text-red-500 hover:text-red-600" : "text-gray-500 hover:text-gray-900",
            "md:opacity-0 group-hover:opacity-100"
          )}
          aria-label={`Add ${product.name} to wishlist`}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product);
          }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill={isWishlisted ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>

        {/* Add to Cart Button (Hover) */}
        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 z-10">
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              if (product.stockStatus !== 'OUT_OF_STOCK') {
                addToCart(product);
              }
            }}
            disabled={product.stockStatus === 'OUT_OF_STOCK'}
            className={cn(
              "w-full text-white text-[11px] uppercase tracking-widest py-3 font-medium transition-colors shadow-lg",
              product.stockStatus === 'OUT_OF_STOCK'
                ? "bg-gray-400 cursor-not-allowed text-gray-200"
                : "bg-black hover:bg-[#101826]"
            )}
          >
            {product.stockStatus === 'OUT_OF_STOCK' ? 'Hết hàng' : 'Thêm vào giỏ'}
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="space-y-1.5 flex-1 flex flex-col justify-end">
        <h3 className="text-[13px] font-medium tracking-[0.02em] leading-tight">
          {product.name}
        </h3>
        <p className="text-[11px] text-[#666] tracking-[0.05em]">
          {product.material}
        </p>
        <div className="flex items-center justify-between mt-1">
          <p className="text-[13px] font-normal tracking-[0.02em]">
            {product.price}
          </p>
          
          {/* Swatches (Max 3 colors + remainder count) */}
          {product.colors && product.colors.length > 0 && (
            <div className="flex items-center gap-1">
              {product.colors.slice(0, 3).map((color, idx) => (
                <span
                  key={idx}
                  className="w-3 h-3 rounded-full border border-gray-300 shadow-sm inline-block"
                  style={{ backgroundColor: color.code }}
                  title={color.name}
                />
              ))}
              {product.colors.length > 3 && (
                <span className="text-[10px] text-gray-400 ml-0.5">+{product.colors.length - 3}</span>
              )}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}

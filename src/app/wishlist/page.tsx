"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useWishlist } from "@/context/WishlistContext";
import { ProductCard } from "@/components/product/ProductCard";

export default function WishlistPage() {
  const { wishlist } = useWishlist();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) return null;

  return (
    <main className="min-h-screen bg-white pt-32 pb-24">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-[#e5e5e5] pb-6 gap-6">
          <div>
            <h1 className="text-6xl md:text-6xl font-serif text-gray-900 mb-2">Danh sách Yêu thích</h1>
            <p className="text-gray-500 text-6xl">Các sản phẩm bạn đã lưu lại để mua sau.</p>
          </div>
          <p className="text-[17px] uppercase tracking-widest text-gray-400">
            {wishlist.length} sản phẩm
          </p>
        </div>

        {wishlist.length === 0 ? (
          <div className="py-24 text-center max-w-lg mx-auto">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="mx-auto mb-6 text-gray-300">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
            <h2 className="text-6xl font-serif text-gray-900 mb-4">Danh sách yêu thích đang trống</h2>
            <p className="text-gray-500 mb-8">Bạn chưa lưu sản phẩm nào. Hãy khám phá các bộ sưu tập của chúng tôi và thêm các sản phẩm bạn yêu thích.</p>
            <Link 
              href="/"
              className="inline-block bg-black text-white px-8 py-3 text-[17px] uppercase tracking-widest font-medium hover:bg-[#101826] transition-colors"
            >
              Khám phá ngay
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 md:gap-x-6 gap-y-12">
            {wishlist.map((product, index) => (
              <ProductCard key={`${product.id || product.name}-${index}`} product={product} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

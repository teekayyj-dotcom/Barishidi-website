"use client";

import { useState, useMemo } from "react";
import { ProductCard, Product, ProductColor } from "@/components/product/ProductCard";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface CollectionProductGridProps {
  products: Product[];
}

type SortOption = 'newest' | 'oldest' | 'price-desc' | 'price-asc';

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'newest', label: 'Mới nhất' },
  { value: 'oldest', label: 'Cũ nhất' },
  { value: 'price-desc', label: 'Giá: Cao - Thấp' },
  { value: 'price-asc', label: 'Giá: Thấp - Cao' },
];

export function CollectionProductGrid({ products }: CollectionProductGridProps) {
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [sortOption, setSortOption] = useState<SortOption>('newest');

  // Sort products
  const sortedAndFilteredProducts = useMemo(() => {
    return [...products].sort((a, b) => {
      if (sortOption === 'newest') {
        return Number(b.id || 0) - Number(a.id || 0);
      }
      if (sortOption === 'oldest') {
        return Number(a.id || 0) - Number(b.id || 0);
      }
      
      const parsePrice = (priceStr: string) => {
        if (!priceStr || priceStr === "Liên hệ") return 0;
        return Number(priceStr.replace(/\D/g, '')) || 0;
      };

      const priceA = parsePrice(a.price);
      const priceB = parsePrice(b.price);

      if (sortOption === 'price-desc') {
        return priceB - priceA;
      }
      if (sortOption === 'price-asc') {
        return priceA - priceB;
      }
      return 0;
    });
  }, [products, sortOption]);

  return (
    <div className="max-w-[1600px] mx-auto w-full px-6 md:px-12 lg:px-20 mt-12">
      {/* Toolbar (Sort Only) */}
      <div className="flex justify-between items-center py-6 border-b border-[#e5e5e5] mb-6">
        <div className="flex items-center gap-6">
          <span className="text-gray-900 text-[13px] font-medium tracking-widest uppercase">
            {sortedAndFilteredProducts.length} sản phẩm
          </span>
        </div>
        
        <div className="relative z-20">
          <button 
            onClick={() => setIsSortOpen(!isSortOpen)}
            className="text-[13px] uppercase tracking-widest font-medium text-gray-500 hover:text-gray-900 transition-colors flex items-center gap-2"
          >
            Sắp xếp
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={cn("transition-transform", isSortOpen && "rotate-180")}>
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </button>
          
          {isSortOpen && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setIsSortOpen(false)} />
              <div className="absolute right-0 mt-4 w-48 bg-white border border-[#e5e5e5] shadow-lg z-20 py-2">
                {SORT_OPTIONS.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => {
                      setSortOption(option.value);
                      setIsSortOpen(false);
                    }}
                    className={cn(
                      "w-full text-left px-4 py-2 text-[12px] uppercase tracking-widest transition-colors",
                      sortOption === option.value ? "font-medium text-gray-900" : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
                    )}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Product Grid or Empty State */}
      {sortedAndFilteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 md:gap-x-6 gap-y-12 pb-24">
          {sortedAndFilteredProducts.map((product, index) => (
            <ProductCard key={`${product.id || product.name}-${index}`} product={product} />
          ))}
        </div>
      ) : (
        <div className="py-24 text-center pb-32">
          <h3 className="text-xl font-serif text-gray-900 mb-4">Không tìm thấy sản phẩm nào.</h3>
        </div>
      )}

    </div>
  );
}

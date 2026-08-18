"use client";

import { useState, useMemo, useEffect } from "react";
import { ProductCard, Product } from "@/components/product/ProductCard";
import { cn } from "@/lib/utils";
import { getPinnedSlugs } from "@/config/pinnedProducts";

interface CollectionProductGridProps {
  products: Product[];
  categorySlug?: string;
  pinnedSlugs?: string[];
}

type SortOption = 'newest' | 'oldest' | 'price-desc' | 'price-asc';

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'newest', label: 'Mới nhất' },
  { value: 'oldest', label: 'Cũ nhất' },
  { value: 'price-desc', label: 'Giá: Cao - Thấp' },
  { value: 'price-asc', label: 'Giá: Thấp - Cao' },
];

export function CollectionProductGrid({ products, categorySlug, pinnedSlugs }: CollectionProductGridProps) {
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [sortOption, setSortOption] = useState<SortOption>('newest');

  // Lấy danh sách slug ghim (nếu có cấu hình)
  const targetPinnedSlugs = pinnedSlugs || (categorySlug ? getPinnedSlugs(categorySlug) : []);

  // Sort products
  const sortedProducts = useMemo(() => {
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

  // Phân chia: 2 sản phẩm đầu (Highlight Grid) & Các sản phẩm còn lại
  const { topFeaturedProducts, remainingProducts } = useMemo(() => {
    if (sortedProducts.length <= 2) {
      return {
        topFeaturedProducts: sortedProducts,
        remainingProducts: [],
      };
    }

    // Helper extract slug from product
    const getSlug = (p: Product) => {
      const parts = p.href.split('/');
      return parts[parts.length - 1] || '';
    };

    // Chỉ tùy chỉnh 2 sản phẩm khi có cấu hình slug trong pinnedProducts.ts
    if (targetPinnedSlugs && targetPinnedSlugs.length > 0) {
      const pinned: Product[] = [];
      const rest: Product[] = [];

      sortedProducts.forEach((product) => {
        const slug = getSlug(product);
        if (targetPinnedSlugs.includes(slug) && pinned.length < 2) {
          pinned.push(product);
        } else {
          rest.push(product);
        }
      });

      // Nếu số lượng ghim chưa đủ 2, bổ sung từ danh sách còn lại
      while (pinned.length < 2 && rest.length > 0) {
        pinned.push(rest.shift()!);
      }

      return {
        topFeaturedProducts: pinned,
        remainingProducts: rest,
      };
    }

    // Mặc định: Lấy 2 sản phẩm đầu tiên theo thứ tự sắp xếp
    return {
      topFeaturedProducts: sortedProducts.slice(0, 2),
      remainingProducts: sortedProducts.slice(2),
    };
  }, [sortedProducts, targetPinnedSlugs]);

  const PRODUCTS_PER_PAGE = 16;
  const [visibleCount, setVisibleCount] = useState(PRODUCTS_PER_PAGE);

  // Reset pagination when sort option changes
  useEffect(() => {
    setVisibleCount(PRODUCTS_PER_PAGE);
  }, [sortOption]);

  const visibleRemainingProducts = remainingProducts.slice(0, visibleCount);
  const hasMore = visibleCount < remainingProducts.length;

  return (
    <div className="max-w-[1600px] mx-auto w-full px-6 md:px-12 lg:px-20 mt-12">
      {/* Toolbar (Sort Only) */}
      <div className="flex justify-between items-center py-6 border-b border-[#e5e5e5] mb-8">
        <div className="flex items-center gap-6">
          <span className="text-gray-900 text-[13px] font-medium tracking-widest uppercase">
            {sortedProducts.length} sản phẩm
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

      {/* Top 2 Highlight Grid */}
      {topFeaturedProducts.length > 0 && (
        <div className={cn(
          "grid grid-cols-1 sm:grid-cols-2 gap-x-6 md:gap-x-10 gap-y-12",
          remainingProducts.length > 0 ? "mb-16 pb-14 border-b border-[#eee]" : "pb-24"
        )}>
          {topFeaturedProducts.map((product, index) => (
            <div key={`featured-${product.id || product.name}-${index}`} className="relative">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      )}

      {/* Remaining Products Grid */}
      {visibleRemainingProducts.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 md:gap-x-6 gap-y-12 pb-16">
          {visibleRemainingProducts.map((product, index) => (
            <ProductCard key={`remaining-${product.id || product.name}-${index}`} product={product} />
          ))}
        </div>
      )}

      {/* Load More Button */}
      {hasMore && (
        <div className="flex justify-center pb-24">
          <button 
            onClick={() => setVisibleCount(prev => prev + PRODUCTS_PER_PAGE)}
            className="berluti-link text-[13px] uppercase tracking-[0.15em] font-sans text-gray-900 border-b border-gray-900/40 hover:border-gray-900 pb-1 no-underline transition-all duration-300"
          >
            Tải thêm sản phẩm
          </button>
        </div>
      )}

      {/* Empty State */}
      {sortedProducts.length === 0 && (
        <div className="py-24 text-center pb-32">
          <h3 className="text-3xl font-serif text-gray-900 mb-4">Không tìm thấy sản phẩm nào.</h3>
        </div>
      )}

    </div>
  );
}


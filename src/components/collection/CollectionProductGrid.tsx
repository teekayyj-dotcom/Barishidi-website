"use client";

import { useState, useMemo } from "react";
import { ProductCard, Product, ProductColor } from "@/components/product/ProductCard";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface CollectionProductGridProps {
  products: Product[];
}

export function CollectionProductGrid({ products }: CollectionProductGridProps) {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);

  // Extract unique colors from all products
  const availableColors = useMemo(() => {
    const colorMap = new Map<string, ProductColor>();
    products.forEach((p) => {
      if (p.colors) {
        p.colors.forEach((c) => {
          if (!colorMap.has(c.name)) {
            colorMap.set(c.name, c);
          }
        });
      }
    });
    return Array.from(colorMap.values());
  }, [products]);

  // Filter products by selected colors
  const filteredProducts = useMemo(() => {
    if (selectedColors.length === 0) return products;
    return products.filter((p) => {
      if (!p.colors) return false;
      return p.colors.some((c) => selectedColors.includes(c.name));
    });
  }, [products, selectedColors]);

  const toggleColor = (colorName: string) => {
    setSelectedColors((prev) =>
      prev.includes(colorName)
        ? prev.filter((c) => c !== colorName)
        : [...prev, colorName]
    );
  };

  return (
    <div className="max-w-[1600px] mx-auto w-full px-6 md:px-12 lg:px-20 mt-12">
      {/* Toolbar (Filters & Sort) */}
      <div className="flex justify-between items-center py-6 border-b border-[#e5e5e5] mb-6">
        <div className="flex items-center gap-6">
          <button 
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className={cn(
              "text-[13px] uppercase tracking-widest font-medium transition-colors flex items-center gap-2",
              isFilterOpen ? "text-gray-900" : "text-gray-500 hover:text-gray-900"
            )}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <line x1="4" y1="21" x2="4" y2="14"></line>
              <line x1="4" y1="10" x2="4" y2="3"></line>
              <line x1="12" y1="21" x2="12" y2="12"></line>
              <line x1="12" y1="8" x2="12" y2="3"></line>
              <line x1="20" y1="21" x2="20" y2="16"></line>
              <line x1="20" y1="12" x2="20" y2="3"></line>
              <line x1="1" y1="14" x2="7" y2="14"></line>
              <line x1="9" y1="8" x2="15" y2="8"></line>
              <line x1="17" y1="16" x2="23" y2="16"></line>
            </svg>
            Bộ Lọc
          </button>
          <span className="text-gray-400 text-sm hidden md:inline">
            {filteredProducts.length} sản phẩm
          </span>
        </div>
        
        <button className="text-[13px] uppercase tracking-widest font-medium text-gray-500 hover:text-gray-900 transition-colors flex items-center gap-2">
          Sắp xếp
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
      </div>

      {/* Filter Panel */}
      <div 
        className={cn(
          "overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          isFilterOpen ? "max-h-[500px] opacity-100 mb-12" : "max-h-0 opacity-0 mb-0"
        )}
      >
        <div className="bg-[#f8f8f8] p-6 md:p-8 flex flex-col items-start">
          <h4 className="text-[12px] font-medium uppercase tracking-widest mb-6">Lọc theo Màu sắc</h4>
          
          {availableColors.length > 0 ? (
            <div className="flex flex-wrap gap-4">
              {availableColors.map((color) => {
                const isSelected = selectedColors.includes(color.name);
                return (
                  <button
                    key={color.name}
                    onClick={() => toggleColor(color.name)}
                    className="flex flex-col items-center gap-2 group"
                  >
                    <div 
                      className={cn(
                        "w-8 h-8 rounded-full border border-gray-200 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ring-offset-2",
                        isSelected ? "ring-2 ring-gray-900 scale-110" : "group-hover:scale-110"
                      )}
                      style={{ backgroundColor: color.code }}
                      title={color.name}
                    />
                    <span className="text-[10px] text-gray-500 uppercase tracking-wider">{color.name}</span>
                  </button>
                );
              })}
            </div>
          ) : (
            <p className="text-[13px] text-gray-500">Không có bộ lọc màu sắc cho danh mục này.</p>
          )}

          {selectedColors.length > 0 && (
            <button 
              onClick={() => setSelectedColors([])}
              className="mt-8 text-[12px] underline text-gray-500 hover:text-gray-900"
            >
              Xóa tất cả bộ lọc
            </button>
          )}
        </div>
      </div>

      {/* Product Grid or Empty State */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 md:gap-x-6 gap-y-12 pb-24">
          {filteredProducts.map((product, index) => (
            <ProductCard key={`${product.id || product.name}-${index}`} product={product} />
          ))}
        </div>
      ) : (
        <div className="py-24 text-center pb-32">
          <h3 className="text-xl font-serif text-gray-900 mb-4">Không tìm thấy sản phẩm nào phù hợp với bộ lọc.</h3>
          <p className="text-gray-500 mb-8">Vui lòng thử chọn màu sắc khác hoặc xóa bộ lọc.</p>
          <button 
            onClick={() => setSelectedColors([])}
            className="inline-block border border-gray-900 text-gray-900 px-8 py-3 text-[13px] uppercase tracking-widest hover:bg-gray-900 hover:text-white transition-colors"
          >
            Xóa bộ lọc
          </button>
        </div>
      )}

    </div>
  );
}

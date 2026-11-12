"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { PackageIcon, Calendar, ArrowRight } from "lucide-react";
import { ProductDetail } from "@/lib/api";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { HeartIcon, MapPinIcon, MailIcon } from "@/components/common/icons";

interface ProductInfoProps {
  product: ProductDetail;
  title: string;
  price: string;
  description: string;
}

export function ProductInfo({ product, title, price, description }: ProductInfoProps) {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const isWishlisted = isInWishlist(product.id || product.name);

  // Parse colors & sizes from product if available
  const sizes = product.sizes && product.sizes.length > 0 ? product.sizes : [];
  const colors = product.colors && product.colors.length > 0 ? product.colors : [];

  const [selectedSize, setSelectedSize] = useState<string | null>(sizes.length === 1 ? sizes[0] : null);
  const [selectedColor, setSelectedColor] = useState<string | null>(colors.length > 0 ? colors[0].name : null);
  const [sizeError, setSizeError] = useState(false);
  const [isAddedFeedback, setIsAddedFeedback] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const defaultImage = product.gallery && product.gallery.length > 0 ? product.gallery[0] : "/images/placeholder.png";

  const handleAddToCart = () => {
    if (product.stockStatus === 'OUT_OF_STOCK') return;

    // If product has sizes and none selected yet, display prompt directly
    if (sizes.length > 0 && !selectedSize) {
      setSizeError(true);
      return;
    }

    addToCart(product, 1, selectedSize || undefined, selectedColor || undefined);
    setIsAddedFeedback(true);
    setTimeout(() => {
      setIsAddedFeedback(false);
    }, 2000);
  };

  return (
    <div className="flex flex-col h-full px-4 md:px-0 py-8 md:py-12 w-full lg:w-[500px] xl:w-[600px] shrink-0">
      <div className="md:sticky md:top-[120px] pb-12 w-full">
        
        {/* Top Header: SKU & Actions */}
        <div className="flex items-center justify-between mb-6 text-gray-500">
          <div className="text-[12px] uppercase tracking-widest font-normal">
            {product.sku && <span>SKU: {product.sku}</span>}
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => toggleWishlist(product)}
              className={cn("transition-colors", isMounted && isWishlisted ? "text-red-500" : "hover:text-gray-900")}
              aria-label="Wishlist"
            >
              <HeartIcon className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Title & Price */}
        <h1 className="text-4xl md:text-[28px] font-sans font-medium text-gray-900 mb-6 leading-snug">
          {title}
        </h1>
        <p className="text-3xl md:text-[22px] text-gray-600 mb-8 font-medium">
          {price}
        </p>

        <hr className="border-t border-gray-200 mb-8" />

        {/* Color Section */}
        {colors.length > 0 && (
          <>
            <div className="mb-8 flex items-start gap-12">
              <span className="text-[12px] font-medium uppercase tracking-[0.2em] mt-10">MÀU SẮC</span>
              <div className="flex flex-col items-center">
                <div className="border-2 border-gray-900 p-0.5 mb-3">
                  <div className="relative w-[70px] h-[90px] bg-[#f5f5f5] overflow-hidden cursor-pointer">
                    <Image 
                      src={defaultImage} 
                      alt={selectedColor || "Color"} 
                      fill 
                      className="object-contain p-1" 
                      sizes="70px" 
                    />
                  </div>
                </div>
                <span className="text-[13px] font-medium text-gray-900 tracking-wide">{selectedColor}</span>
              </div>
            </div>
            <hr className="border-t border-gray-200 mb-8" />
          </>
        )}

        {/* Size Selection Section (Inlined directly on product page) */}
        {sizes.length > 0 && (
          <>
            <div className="mb-8">
              <div className="flex items-center justify-between mb-3.5">
                <div className="flex items-center gap-2">
                  <span className="text-[12px] font-medium uppercase tracking-[0.2em] text-gray-900">
                    Kích cỡ
                  </span>
                  {selectedSize && (
                    <span className="text-[13px] text-gray-700 font-semibold tracking-wide">
                      : <span className="text-black uppercase">{selectedSize}</span>
                    </span>
                  )}
                </div>
                <Link 
                  href="/dich-vu#dat-lich-tu-van" 
                  className="text-[11px] uppercase tracking-wider text-gray-500 hover:text-black underline underline-offset-4 transition-colors"
                >
                  Tư vấn kích cỡ
                </Link>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {sizes.map((size) => {
                  const isSelected = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => {
                        setSelectedSize(size);
                        setSizeError(false);
                      }}
                      className={cn(
                        "min-w-[56px] h-12 px-4 border text-[13px] font-medium transition-all duration-150 flex items-center justify-center rounded-none cursor-pointer",
                        isSelected
                          ? "bg-black text-white border-black ring-1 ring-black shadow-sm"
                          : sizeError
                            ? "bg-white text-gray-900 border-red-300 hover:border-black hover:bg-gray-50"
                            : "bg-white text-gray-900 border-gray-300 hover:border-black hover:bg-gray-50"
                      )}
                    >
                      <span className="tracking-wider">{size}</span>
                    </button>
                  );
                })}
              </div>

              {sizeError && (
                <p className="text-[12px] text-red-600 mt-2.5 font-medium">
                  * Vui lòng chọn kích cỡ trước khi thêm vào giỏ hàng
                </p>
              )}
            </div>
            <hr className="border-t border-gray-200 mb-8" />
          </>
        )}

        {/* Add to Cart */}
        <button 
          type="button"
          onClick={handleAddToCart}
          disabled={product.stockStatus === 'OUT_OF_STOCK'}
          className={cn(
            "w-full h-16 text-white uppercase tracking-[0.2em] font-medium text-[13px] transition-all mb-5 flex items-center justify-center gap-2",
            product.stockStatus === 'OUT_OF_STOCK'
              ? "bg-gray-400 cursor-not-allowed"
              : isAddedFeedback
                ? "bg-emerald-800"
                : "bg-black hover:bg-[#101826]"
          )}
        >
          {product.stockStatus === 'OUT_OF_STOCK' 
            ? "Hết hàng" 
            : isAddedFeedback 
              ? "✓ Đã thêm vào giỏ" 
              : "Thêm vào giỏ"}
        </button>

        {/* Shipping info */}
        <div className="flex items-center gap-3 text-[13px] font-medium text-gray-900 mb-6">
          <PackageIcon className="w-5 h-5" strokeWidth={1.5} />
          <span>*Miễn phí giao hàng và đổi trả trong 30 ngày</span>
        </div>

        {/* Booking Consultation Box */}
        <div className="p-5 border border-[#e8e6e1] bg-[#faf9f6] mb-8 transition-colors hover:border-gray-400">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2 text-gray-900">
              <Calendar className="w-4 h-4 text-gray-800" strokeWidth={1.5} />
              <span className="text-[12px] font-semibold uppercase tracking-[0.15em]">Đặt lịch tư vấn & thử đồ</span>
            </div>
            <span className="text-[11px] text-gray-500 uppercase tracking-wider">Miễn phí</span>
          </div>
          <p className="text-[13px] text-gray-600 leading-relaxed mb-3">
            Trải nghiệm dịch vụ đo dáng và tư vấn phong cách riêng từ chuyên viên Barishidi Paris tại Showroom.
          </p>
          <Link 
            href="/dich-vu#dat-lich-tu-van" 
            className="inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-widest text-black hover:text-gray-600 transition-colors group"
          >
            <span className="border-b border-black group-hover:border-gray-600 pb-0.5 transition-colors">
              Đặt lịch hẹn ngay
            </span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-start gap-6 pt-4 border-t border-gray-200">
          <Link href="/dich-vu#dat-lich-tu-van" className="flex items-center gap-2 text-[12px] font-medium uppercase tracking-widest group">
            <MapPinIcon className="w-4 h-4 text-gray-600 group-hover:text-black transition-colors" />
            <span className="border-b border-gray-900 pb-0.5 group-hover:border-transparent transition-colors text-gray-600 group-hover:text-black">Đặt lịch tư vấn</span>
          </Link>
          <Link href="/dich-vu" className="flex items-center gap-2 text-[12px] font-medium uppercase tracking-widest group">
            <MailIcon className="w-4 h-4 text-gray-600 group-hover:text-black transition-colors" />
            <span className="border-b border-gray-900 pb-0.5 group-hover:border-transparent transition-colors text-gray-600 group-hover:text-black">Bạn cần hỗ trợ?</span>
          </Link>
        </div>

      </div>
    </div>
  );
}

'use client';

import React, { useRef, useEffect, useState } from 'react';
import Link from 'next/link';
import { XIcon, CheckIcon, RulerIcon, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import gsap from 'gsap';
import { ProductDetail } from '@/lib/api';
import { cn } from '@/lib/utils';

interface SizeDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  product: ProductDetail;
  sizes: string[];
  selectedSize: string | null;
  onSelectSize: (size: string) => void;
}

export function SizeDrawer({
  isOpen,
  onClose,
  product,
  sizes = [],
  selectedSize,
  onSelectSize,
}: SizeDrawerProps) {
  const [shouldRender, setShouldRender] = useState(isOpen);
  const containerRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  const defaultImage = product.gallery && product.gallery.length > 0 
    ? product.gallery[0] 
    : (product.image || '/images/placeholder.png');

  // Handle rendering mount/unmount for GSAP animations
  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
    }
  }, [isOpen]);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [isOpen]);

  // GSAP animations matching SearchBar drawer
  useEffect(() => {
    if (!shouldRender) return;

    if (isOpen) {
      // Animate in
      gsap.fromTo(
        overlayRef.current,
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 0.4, ease: 'power3.out' }
      );
      gsap.fromTo(
        drawerRef.current,
        { x: '100%' },
        { x: '0%', duration: 0.5, ease: 'power3.out' }
      );
    } else {
      // Animate out
      gsap.to(overlayRef.current, {
        autoAlpha: 0,
        duration: 0.35,
        ease: 'power2.inOut',
      });
      gsap.to(drawerRef.current, {
        x: '100%',
        duration: 0.4,
        ease: 'power2.inOut',
        onComplete: () => {
          setShouldRender(false);
        },
      });
    }
  }, [isOpen, shouldRender]);

  const handleSelect = (size: string) => {
    onSelectSize(size);
  };

  const handleConfirm = () => {
    onClose();
  };

  if (!shouldRender) return null;

  return (
    <div ref={containerRef} className="fixed inset-0 z-[100] flex justify-end">
      {/* Overlay Backdrop */}
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-black/40 backdrop-blur-sm opacity-0 invisible"
        onClick={onClose}
      />

      {/* Slide-in Drawer Container */}
      <div
        ref={drawerRef}
        className="relative h-[100vh] w-full sm:w-[480px] bg-background shadow-2xl flex flex-col transform translate-x-full overflow-hidden z-10"
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-gray-100">
          <div>
            <span className="text-[15px] font-semibold uppercase tracking-[0.25em] text-gray-500">
              Barishidi Paris
            </span>
            <h2 className="text-[21px] font-serif font-medium text-gray-900 tracking-wide mt-0.5">
              Chọn kích cỡ
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 hover:opacity-60 transition-opacity rounded-full hover:bg-gray-100"
            aria-label="Đóng"
          >
            <XIcon className="w-5 h-5 font-light text-slate-800" strokeWidth={1.5} />
          </button>
        </div>

        {/* Product Preview Card */}
        <div className="px-8 py-5 bg-[#faf9f7] border-b border-gray-100 flex items-center gap-4">
          <div className="relative w-[60px] h-[75px] bg-[#f0ede8] overflow-hidden flex-shrink-0 border border-gray-200">
            <Image
              src={defaultImage}
              alt={product.name}
              fill
              className="object-contain p-1 mix-blend-multiply"
              sizes="60px"
            />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-serif text-[18px] text-gray-900 font-medium truncate">
              {product.name}
            </h3>
            <p className="text-[17px] text-gray-600 font-medium mt-1">
              {product.price}
            </p>
            {selectedSize && (
              <p className="text-[16px] text-gray-900 font-semibold mt-1">
                Đang chọn: <span className="text-black uppercase tracking-wider">{selectedSize}</span>
              </p>
            )}
          </div>
        </div>

        {/* Body Content - Available Sizes */}
        <div className="px-8 py-8 flex-1 overflow-y-auto custom-scrollbar flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-5">
              <span className="text-[16px] font-medium uppercase tracking-[0.2em] text-gray-900">
                Kích cỡ khả dụng
              </span>
              <div className="flex items-center gap-1.5 text-[16px] text-gray-500">
                <RulerIcon className="w-3.5 h-3.5" />
                <span>Bảng quy chuẩn chuẩn quốc tế</span>
              </div>
            </div>

            {sizes && sizes.length > 0 ? (
              <div className="grid grid-cols-3 sm:grid-cols-3 gap-3">
                {sizes.map((size) => {
                  const isSelected = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => handleSelect(size)}
                      className={cn(
                        "h-16 relative flex flex-col items-center justify-center rounded-none border text-[18px] font-medium transition-all duration-200",
                        isSelected
                          ? "bg-black text-white border-black shadow-sm ring-1 ring-black"
                          : "bg-white text-gray-900 border-gray-300 hover:border-black hover:bg-gray-50"
                      )}
                    >
                      <span className="tracking-wider">{size}</span>
                      {isSelected && (
                        <CheckIcon className="w-3.5 h-3.5 absolute top-1.5 right-1.5 text-white" />
                      )}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="py-12 px-6 text-center border border-dashed border-gray-200 bg-gray-50/50">
                <p className="font-serif text-[18px] text-gray-700 mb-2">
                  Sản phẩm này có kích thước tiêu chuẩn (Free size)
                </p>
                <p className="text-[16px] text-gray-500 mb-6">
                  Quý khách có thể lựa chọn Free size để tiếp tục đặt hàng.
                </p>
                <button
                  type="button"
                  onClick={() => handleSelect('Free size')}
                  className={cn(
                    "px-6 py-3 border text-[17px] font-medium uppercase tracking-widest transition-colors",
                    selectedSize === 'Free size'
                      ? "bg-black text-white border-black"
                      : "bg-white text-gray-900 border-gray-300 hover:border-black"
                  )}
                >
                  Chọn Free size
                </button>
              </div>
            )}

            {/* Note & Consultation */}
            <div className="mt-8 p-4 bg-[#faf9f6] border border-gray-200 rounded-none space-y-3">
              <p className="text-[16px] text-gray-600 leading-relaxed">
                * Chưa chắc chắn về kích cỡ phù hợp hoặc muốn trải nghiệm thử đồ trực tiếp?
              </p>
              <Link
                href="/dich-vu#dat-lich-tu-van"
                onClick={onClose}
                className="inline-flex items-center gap-2 text-[16px] font-semibold uppercase tracking-widest text-black hover:text-gray-600 transition-colors group"
              >
                <span className="border-b border-black group-hover:border-gray-600 pb-0.5 transition-colors">
                  Đặt lịch tư vấn & đo dáng tại Showroom
                </span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Bottom Confirmation Button */}
          <div className="pt-8 mt-6 border-t border-gray-100">
            <button
              type="button"
              onClick={handleConfirm}
              disabled={!selectedSize && sizes.length > 0}
              className={cn(
                "w-full h-14 text-white uppercase tracking-[0.2em] font-medium text-[17px] transition-all flex items-center justify-center gap-2",
                selectedSize || sizes.length === 0
                  ? "bg-black hover:bg-[#101826] cursor-pointer"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              )}
            >
              <span>{selectedSize ? `Xác nhận: Size ${selectedSize}` : "Vui lòng chọn 1 kích cỡ"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

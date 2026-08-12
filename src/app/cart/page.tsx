"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { getProductsBySlugs } from "@/lib/api";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/Skeleton";

export default function CartPage() {
  const { cart, cartTotal, removeFromCart, updateQuantity } = useCart();
  const [isClient, setIsClient] = useState(false);
  const [outOfStockItems, setOutOfStockItems] = useState<string[]>([]);
  const [isValidating, setIsValidating] = useState(true);

  useEffect(() => {
    setIsClient(true);
    
    const validateStock = async () => {
      if (cart.length === 0) {
        setIsValidating(false);
        return;
      }
      
      const slugs = cart.map(item => {
        if (!item.href) return '';
        const parts = item.href.split('/');
        return parts[parts.length - 1];
      }).filter(Boolean);
      
      if (slugs.length === 0) {
        setIsValidating(false);
        return;
      }
      
      try {
        const latestProducts = await getProductsBySlugs(slugs);
        const outOfStockIds: string[] = [];
        
        cart.forEach(cartItem => {
          if (!cartItem.href) return;
          const parts = cartItem.href.split('/');
          const slug = parts[parts.length - 1];
          const latestData = latestProducts.find(p => p.slug === slug);
          if (latestData && latestData.stockStatus === 'OUT_OF_STOCK') {
            outOfStockIds.push(cartItem.id || cartItem.name);
          }
        });
        
        setOutOfStockItems(outOfStockIds);
      } catch (error) {
        console.error("Failed to validate stock:", error);
      } finally {
        setIsValidating(false);
      }
    };
    
    validateStock();
  }, [cart]);

  if (!isClient) {
    return (
      <main className="min-h-screen bg-white pt-32 pb-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 lg:px-20">
          <Skeleton className="h-10 md:h-12 w-64 md:w-96 mb-2 rounded-none" />
          <div className="border-b border-[#e5e5e5] pb-6 mb-8"></div>
          
          <div className="flex flex-col lg:flex-row gap-12 mt-8">
            <div className="w-full lg:w-2/3">
              <div className="hidden md:grid grid-cols-12 gap-4 border-b border-gray-200 pb-4">
                <Skeleton className="col-span-6 h-4 w-20 rounded-none" />
                <Skeleton className="col-span-3 h-4 w-16 mx-auto rounded-none" />
                <Skeleton className="col-span-3 h-4 w-16 ml-auto rounded-none" />
              </div>
              <div className="space-y-8 mt-8">
                {[1, 2].map((i) => (
                  <div key={i} className="flex gap-4 md:gap-6">
                    <Skeleton className="w-24 md:w-32 aspect-[3/4] rounded-none" />
                    <div className="flex-1 space-y-3 py-2">
                      <Skeleton className="h-5 w-3/4 rounded-none" />
                      <Skeleton className="h-4 w-1/4 rounded-none" />
                      <Skeleton className="h-4 w-1/3 rounded-none" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="w-full lg:w-1/3">
              <div className="bg-[#f9f9f9] p-8">
                <Skeleton className="h-7 w-48 mb-6 rounded-none" />
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between">
                    <Skeleton className="h-4 w-20 rounded-none" />
                    <Skeleton className="h-4 w-24 rounded-none" />
                  </div>
                  <div className="flex justify-between">
                    <Skeleton className="h-4 w-24 rounded-none" />
                    <Skeleton className="h-4 w-32 rounded-none" />
                  </div>
                </div>
                <div className="border-t border-gray-200 pt-4 mb-8 flex justify-between items-end">
                  <Skeleton className="h-5 w-24 rounded-none" />
                  <Skeleton className="h-8 w-32 rounded-none" />
                </div>
                <Skeleton className="h-12 w-full rounded-none" />
              </div>
            </div>
          </div>
        </div>
      </main>
    );
  }

  const hasOutOfStock = outOfStockItems.length > 0;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  return (
    <main className="min-h-screen bg-white pt-32 pb-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 lg:px-20">
        <h1 className="text-6xl md:text-6xl font-serif text-gray-900 mb-2 border-b border-[#e5e5e5] pb-6">Giỏ hàng của bạn</h1>

        {cart.length === 0 ? (
          <div className="py-24 text-center max-w-lg mx-auto">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="mx-auto mb-6 text-gray-300">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
            <h2 className="text-6xl font-serif text-gray-900 mb-4">Giỏ hàng đang trống</h2>
            <p className="text-gray-500 mb-8">Giỏ hàng của bạn đang trống. Hãy khám phá các bộ sưu tập của chúng tôi.</p>
            <Link 
              href="/collections"
              className="inline-block bg-black text-white px-8 py-3 text-[17px] uppercase tracking-widest font-medium hover:bg-[#101826] transition-colors"
            >
              Tiếp tục mua sắm
            </Link>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-12 mt-8">
            {/* Cart Items List */}
            <div className="w-full lg:w-2/3">
              <div className="hidden md:grid grid-cols-12 gap-4 border-b border-gray-200 pb-4 text-6xl font-medium uppercase tracking-widest text-gray-500">
                <div className="col-span-6">Sản phẩm</div>
                <div className="col-span-3 text-center">Số lượng</div>
                <div className="col-span-3 text-right">Tổng</div>
              </div>

              <div className="space-y-8 mt-8">
                {cart.map((item) => {
                  const isOutOfStock = outOfStockItems.includes(item.id || item.name);
                  return (
                    <div key={item.cartItemId} className={cn("grid grid-cols-1 md:grid-cols-12 gap-6 items-center relative", isOutOfStock && "opacity-50 grayscale")}>
                      <div className="col-span-1 md:col-span-6 flex gap-4 md:gap-6">
                        <Link href={item.href || '#'} className="w-24 md:w-32 aspect-[3/4] relative bg-[#f8f8f8] flex-shrink-0">
                          <Image 
                            src={item.image} 
                            alt={item.name}
                            fill
                            className="object-cover"
                          />
                        </Link>
                        <div className="flex flex-col justify-center">
                          <Link href={item.href || '#'}>
                            <h3 className="text-6xl md:text-6xl font-medium text-gray-900 hover:text-[#5c3a1e] transition-colors">{item.name}</h3>
                          </Link>
                          <p className="text-[12px] md:text-sm text-gray-500 mt-2">{item.price}</p>
                          <p className="text-[16px] md:text-6xl text-gray-500 mt-1">{item.material}</p>
                          {item.selectedSize && (
                            <p className="text-[16px] md:text-6xl text-gray-700 mt-1 font-medium">
                              Kích cỡ: <span className="text-black uppercase">{item.selectedSize}</span>
                            </p>
                          )}
                          {item.selectedColor && (
                            <p className="text-[16px] md:text-6xl text-gray-500 mt-1">Màu: {item.selectedColor}</p>
                          )}
                          {item.colors && item.colors.length > 0 && !item.selectedColor && (
                            <p className="text-[16px] md:text-6xl text-gray-500 mt-1">Màu: {item.colors[0].name}</p>
                          )}
                          {isOutOfStock && (
                            <p className="text-red-500 text-[15px] font-medium mt-2 uppercase tracking-wider">
                              Đã hết hàng
                            </p>
                          )}
                          
                          <button 
                            onClick={() => removeFromCart(item.cartItemId)}
                            className="text-[16px] uppercase tracking-widest text-gray-400 hover:text-red-500 transition-colors mt-4 self-start pointer-events-auto relative z-10"
                          >
                            Xóa
                          </button>
                        </div>
                      </div>

                      {/* Quantity Control for mobile and desktop */}
                      <div className="col-span-1 md:col-span-3 flex justify-between md:justify-center items-center">
                        <span className="md:hidden text-6xl uppercase tracking-widest text-gray-500">Số lượng:</span>
                        <div className="flex items-center border border-gray-200 bg-white relative z-10">
                          <button 
                            className="px-3 py-1.5 text-gray-500 hover:bg-gray-50 transition-colors pointer-events-auto"
                            onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                            disabled={isOutOfStock}
                          >
                            -
                          </button>
                          <span className="w-10 text-center text-6xl">{item.quantity}</span>
                          <button 
                            className="px-3 py-1.5 text-gray-500 hover:bg-gray-50 transition-colors pointer-events-auto"
                            onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                            disabled={isOutOfStock}
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <div className="col-span-1 md:col-span-3 flex justify-between md:justify-end items-center">
                        <span className="md:hidden text-6xl uppercase tracking-widest text-gray-500">Tổng:</span>
                        <span className="text-6xl md:text-6xl font-medium text-[#5c3a1e]">
                          {/* If we strictly parsed price earlier we can multiply, otherwise just use price x qty logic. 
                          Reusing logic from CartContext for formatPrice */
                          formatPrice(item.quantity * (parseInt(item.price.replace(/[^0-9]/g, "")) || 0))}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Order Summary */}
            <div className="w-full lg:w-1/3">
              <div className="bg-[#f9f9f9] p-8">
                <h2 className="text-6xl font-serif text-gray-900 mb-6">Tóm tắt đơn hàng</h2>
                
                <div className="space-y-4 text-6xl text-gray-600 mb-6">
                  <div className="flex justify-between">
                    <span>Tạm tính</span>
                    <span>{formatPrice(cartTotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Phí vận chuyển</span>
                    <span>Tính khi thanh toán</span>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-4 mb-8 flex justify-between items-end">
                  <span className="text-6xl font-medium text-gray-900">Tổng cộng</span>
                  <span className="text-2xl font-serif text-[#5c3a1e]">{formatPrice(cartTotal)}</span>
                </div>
                <div className="pt-8">
                  {isValidating || hasOutOfStock ? (
                    <button 
                      disabled
                      className="w-full text-center bg-gray-400 text-white py-4 text-[17px] uppercase tracking-widest font-medium cursor-not-allowed"
                    >
                      {isValidating ? "Đang kiểm tra..." : "Vui lòng xoá sản phẩm hết hàng"}
                    </button>
                  ) : (
                    <Link 
                      href="/checkout"
                      className="block w-full text-center bg-black text-white py-4 text-[17px] uppercase tracking-widest font-medium hover:bg-[#101826] transition-colors"
                    >
                      Tiến hành thanh toán
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

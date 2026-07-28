"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { getProductsBySlugsAction } from "@/lib/actions";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/Skeleton";

export default function CheckoutPage() {
  const { cart, cartTotal, removeFromCart, updateQuantity } = useCart();
  const [isClient, setIsClient] = useState(false);
  const [outOfStockItems, setOutOfStockItems] = useState<string[]>([]);
  const [isValidating, setIsValidating] = useState(true);

  useEffect(() => {
    setIsClient(true);
    
    // Validate stock for items in cart
    const validateStock = async () => {
      if (cart.length === 0) {
        setIsValidating(false);
        return;
      }
      
      const slugs = cart.map(item => {
        // extract slug from href e.g., /product/ao-so-mi
        if (!item.href) return '';
        const parts = item.href.split('/');
        return parts[parts.length - 1];
      }).filter(Boolean);
      
      if (slugs.length === 0) {
        setIsValidating(false);
        return;
      }
      
      try {
        const latestProducts = await getProductsBySlugsAction(slugs);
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
      <main className="min-h-screen bg-[#F9F9F7] pt-24 pb-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 lg:px-20">
          <div className="flex justify-center mb-10">
            <Skeleton className="h-10 w-48 rounded-none" />
          </div>
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            <div className="w-full lg:w-3/5 bg-white p-8 md:p-10 shadow-sm">
              <Skeleton className="h-7 w-48 mb-6 rounded-none" />
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2"><Skeleton className="h-4 w-24 rounded-none" /><Skeleton className="h-12 w-full rounded-none" /></div>
                  <div className="space-y-2"><Skeleton className="h-4 w-24 rounded-none" /><Skeleton className="h-12 w-full rounded-none" /></div>
                </div>
                <div className="space-y-2"><Skeleton className="h-4 w-20 rounded-none" /><Skeleton className="h-12 w-full rounded-none" /></div>
                <div className="space-y-2">
                  <Skeleton className="h-4 w-32 rounded-none" />
                  <Skeleton className="h-12 w-full rounded-none mb-4" />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Skeleton className="h-12 w-full rounded-none" />
                    <Skeleton className="h-12 w-full rounded-none" />
                  </div>
                </div>
                <div className="space-y-2"><Skeleton className="h-4 w-48 rounded-none" /><Skeleton className="h-32 w-full rounded-none" /></div>
                <div className="pt-6"><Skeleton className="h-14 w-full rounded-none" /></div>
              </div>
            </div>
            <div className="w-full lg:w-2/5 bg-white p-8 shadow-sm">
              <Skeleton className="h-7 w-48 mb-6 rounded-none" />
              <div className="space-y-6 mb-6">
                {[1, 2].map(i => (
                  <div key={i} className="flex gap-4">
                    <Skeleton className="w-20 h-24 rounded-none shrink-0" />
                    <div className="flex-1 space-y-2 py-1">
                      <Skeleton className="h-4 w-3/4 rounded-none" />
                      <Skeleton className="h-3 w-1/2 rounded-none" />
                      <div className="flex justify-between pt-2">
                        <Skeleton className="h-4 w-1/3 rounded-none" />
                        <Skeleton className="h-4 w-1/4 rounded-none" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-200 pt-6 space-y-4">
                <div className="flex justify-between"><Skeleton className="h-4 w-20 rounded-none" /><Skeleton className="h-4 w-24 rounded-none" /></div>
                <div className="flex justify-between"><Skeleton className="h-4 w-24 rounded-none" /><Skeleton className="h-4 w-20 rounded-none" /></div>
                <div className="pt-4 border-t border-gray-200 flex justify-between items-center">
                  <Skeleton className="h-5 w-24 rounded-none" />
                  <Skeleton className="h-7 w-32 rounded-none" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    );
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  const hasOutOfStock = outOfStockItems.length > 0;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (hasOutOfStock) {
      alert("Giỏ hàng của bạn chứa sản phẩm đã hết hàng. Vui lòng xoá sản phẩm đó trước khi thanh toán.");
      return;
    }
    alert("Tính năng thanh toán sẽ được tích hợp với WooCommerce API trong giai đoạn tiếp theo.");
  };

  if (cart.length === 0) {
    return (
      <main className="min-h-screen bg-white pt-32 pb-24">
        <div className="max-w-[800px] mx-auto px-6 text-center">
          <h1 className="text-3xl font-serif text-gray-900 mb-6">Thanh Toán</h1>
          <p className="text-gray-500 mb-8">Giỏ hàng của bạn đang trống.</p>
          <Link 
            href="/collections"
            className="inline-block border border-gray-900 text-gray-900 px-8 py-3 text-[13px] uppercase tracking-widest hover:bg-[#101826] hover:text-white hover:border-[#101826] transition-colors"
          >
            Tiếp tục mua sắm
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F9F9F7] pt-24 pb-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 lg:px-20">
        <h1 className="text-3xl font-serif text-gray-900 mb-10 text-center">Thanh Toán</h1>
        
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          
          {/* Checkout Form */}
          <div className="w-full lg:w-3/5 bg-white p-8 md:p-10 shadow-sm">
            <h2 className="text-xl font-serif text-gray-900 mb-6">Thông tin giao hàng</h2>
            <form onSubmit={handleCheckout} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Họ và tên *</label>
                  <input type="text" required className="w-full border border-gray-300 p-3 outline-none focus:border-gray-900 transition-colors" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Số điện thoại *</label>
                  <input type="tel" required className="w-full border border-gray-300 p-3 outline-none focus:border-gray-900 transition-colors" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                <input type="email" required className="w-full border border-gray-300 p-3 outline-none focus:border-gray-900 transition-colors" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Địa chỉ giao hàng *</label>
                <input type="text" required className="w-full border border-gray-300 p-3 outline-none focus:border-gray-900 transition-colors mb-4" placeholder="Số nhà, Tên đường..." />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input type="text" required className="w-full border border-gray-300 p-3 outline-none focus:border-gray-900 transition-colors" placeholder="Quận / Huyện" />
                  <input type="text" required className="w-full border border-gray-300 p-3 outline-none focus:border-gray-900 transition-colors" placeholder="Tỉnh / Thành phố" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Ghi chú đơn hàng (Tùy chọn)</label>
                <textarea rows={4} className="w-full border border-gray-300 p-3 outline-none focus:border-gray-900 transition-colors"></textarea>
              </div>

              <div className="pt-6">
                <button 
                  type="submit"
                  disabled={isValidating || hasOutOfStock}
                  className={cn(
                    "w-full text-white text-[13px] uppercase tracking-widest font-medium py-4 transition-colors",
                    (isValidating || hasOutOfStock) ? "bg-gray-400 cursor-not-allowed" : "bg-black hover:bg-[#101826]"
                  )}
                >
                  {isValidating ? "Đang kiểm tra..." : hasOutOfStock ? "Vui lòng xoá sản phẩm hết hàng" : "Xác nhận đặt hàng"}
                </button>
              </div>
            </form>
          </div>

          {/* Order Summary */}
          <div className="w-full lg:w-2/5 bg-white p-8 shadow-sm lg:sticky lg:top-32">
            <h2 className="text-xl font-serif text-gray-900 mb-6">Tóm tắt đơn hàng</h2>
            
            <div className="space-y-6 max-h-[50vh] overflow-y-auto pr-2 mb-6">
              {cart.map((item, index) => {
                const isOutOfStock = outOfStockItems.includes(item.id || item.name);
                return (
                  <div key={item.cartItemId} className={cn("flex gap-4 relative", isOutOfStock && "opacity-50 grayscale")}>
                    <div className="w-20 h-28 relative bg-[#f8f8f8] flex-shrink-0">
                      <Image 
                        src={item.image} 
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-center">
                      <h3 className="text-[13px] font-medium text-gray-900 leading-tight">{item.name}</h3>
                      {item.selectedColor && (
                        <p className="text-[11px] text-gray-500 mt-1 uppercase tracking-wider">
                          Màu sắc: {item.selectedColor}
                        </p>
                      )}
                      {item.selectedSize && (
                        <p className="text-[11px] text-gray-500 mt-1 uppercase tracking-wider">
                          Kích thước: {item.selectedSize}
                        </p>
                      )}
                      <p className="text-[12px] text-gray-500 mt-1">{formatPrice(parseInt(item.price.replace(/\D/g, '')) * (item.quantity || 1))}</p>
                      {isOutOfStock && (
                        <p className="text-red-500 text-[11px] font-medium mt-1 uppercase tracking-wider">
                          Đã hết hàng
                        </p>
                      )}
                      <div className="flex justify-between items-center mt-3">
                        <div className="flex items-center border border-gray-200 bg-white">
                          <button 
                            type="button"
                            onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                            className="px-2 py-0.5 text-gray-500 hover:text-black pointer-events-auto"
                            disabled={isOutOfStock}
                          >-</button>
                          <span className="px-2 text-xs">{item.quantity}</span>
                          <button 
                            type="button"
                            onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                            className="px-2 py-0.5 text-gray-500 hover:text-black pointer-events-auto"
                            disabled={isOutOfStock}
                          >+</button>
                        </div>
                        <button 
                          type="button"
                          onClick={() => removeFromCart(item.cartItemId)}
                          className="text-[11px] uppercase tracking-widest text-red-500 hover:text-red-700 pointer-events-auto relative z-10"
                        >
                          Xóa
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="border-t border-gray-200 pt-6 space-y-4">
              <div className="flex justify-between items-center text-[13px] text-gray-600">
                <span>Tạm tính</span>
                <span>{formatPrice(cartTotal)}</span>
              </div>
              <div className="flex justify-between items-center text-[13px] text-gray-600">
                <span>Phí vận chuyển</span>
                <span>Miễn phí</span>
              </div>
              
              <div className="pt-4 border-t border-gray-200">
                <div className="flex justify-between items-center">
                  <span className="text-[15px] font-medium text-gray-900">Tổng cộng</span>
                  <span className="text-xl font-medium text-gray-900">{formatPrice(cartTotal)}</span>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </main>
  );
}

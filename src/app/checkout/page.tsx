"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";

export default function CheckoutPage() {
  const { cart, cartTotal, removeFromCart, updateQuantity } = useCart();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) return null;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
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
                  className="w-full bg-black text-white text-[13px] uppercase tracking-widest font-medium py-4 hover:bg-[#101826] transition-colors"
                >
                  Xác nhận đặt hàng
                </button>
              </div>
            </form>
          </div>

          {/* Order Summary */}
          <div className="w-full lg:w-2/5 bg-white p-8 shadow-sm lg:sticky lg:top-32">
            <h2 className="text-xl font-serif text-gray-900 mb-6">Tóm tắt đơn hàng</h2>
            
            <div className="space-y-6 max-h-[50vh] overflow-y-auto pr-2 mb-6">
              {cart.map((item) => (
                <div key={item.cartItemId} className="flex gap-4">
                  <div className="w-20 h-28 relative bg-[#f8f8f8] flex-shrink-0">
                    <Image 
                      src={item.image} 
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-center">
                    <h3 className="text-[13px] font-medium text-gray-900">{item.name}</h3>
                    <p className="text-[12px] text-gray-500 mt-1">{item.price}</p>
                    <div className="flex justify-between items-center mt-3">
                      <div className="flex items-center border border-gray-200">
                        <button 
                          onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                          className="px-2 py-0.5 text-gray-500 hover:text-black"
                        >-</button>
                        <span className="px-2 text-xs">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                          className="px-2 py-0.5 text-gray-500 hover:text-black"
                        >+</button>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.cartItemId)}
                        className="text-[11px] uppercase tracking-widest text-red-500 hover:text-red-700"
                      >
                        Xóa
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-200 pt-6 space-y-4">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Tạm tính</span>
                <span>{formatPrice(cartTotal)}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Phí vận chuyển</span>
                <span>Miễn phí</span>
              </div>
              <div className="flex justify-between text-lg font-medium text-gray-900 pt-4 border-t border-gray-200">
                <span>Tổng cộng</span>
                <span className="text-[#5c3a1e]">{formatPrice(cartTotal)}</span>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </main>
  );
}

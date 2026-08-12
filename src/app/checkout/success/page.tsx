"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, ShoppingBag, ArrowRight } from "lucide-react";

function SuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");

  return (
    <main className="min-h-screen bg-[#F9F9F7] pt-28 pb-24 flex items-center justify-center">
      <div className="max-w-[700px] w-full mx-auto px-6">
        <div className="bg-white p-8 md:p-14 shadow-sm text-center border border-gray-100">
          <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6 text-emerald-600">
            <CheckCircle2 className="w-10 h-10" strokeWidth={1.5} />
          </div>

          <span className="text-[11px] uppercase tracking-[0.25em] text-[#888] font-medium mb-2 block">
            Đặt hàng thành công
          </span>
          <h1 className="text-4xl md:text-6xl font-serif text-gray-900 mb-4">
            Cảm ơn quý khách đã tin tưởng
          </h1>
          
          {orderId && (
            <div className="inline-block bg-[#F9F9F7] px-5 py-2.5 my-4 border border-gray-200">
              <span className="text-base uppercase tracking-widest text-gray-500 mr-2">Mã đơn hàng:</span>
              <span className="font-semibold text-gray-900 tracking-wider">#{orderId}</span>
            </div>
          )}

          <p className="text-gray-600 text-[14px] md:text-[15px] leading-relaxed max-w-lg mx-auto mb-8 mt-2">
            Đơn hàng của quý khách đã được chuyển tới bộ phận chăm sóc khách hàng của <strong>Barishidi Paris</strong>. Chuyên viên của chúng tôi sẽ sớm liên hệ xác nhận và giao hàng trong thời gian sớm nhất.
          </p>

          <div className="border-t border-b border-gray-100 py-6 mb-8 text-left space-y-3 text-base text-gray-500">
            <div className="flex justify-between">
              <span>Hotline hỗ trợ 24/7:</span>
              <a href="tel:0916684166" className="text-gray-900 font-medium hover:underline">0916 684 166</a>
            </div>
            <div className="flex justify-between">
              <span>Email CSKH:</span>
              <a href="mailto:chuoiquanly@goldensun.com.vn" className="text-gray-900 font-medium hover:underline">chuoiquanly@goldensun.com.vn</a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/collections"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-black text-white px-8 py-4 text-[12px] uppercase tracking-widest font-medium hover:bg-[#101826] transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              Tiếp tục mua sắm
            </Link>
            <Link
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-gray-300 text-gray-800 px-8 py-4 text-[12px] uppercase tracking-widest font-medium hover:bg-gray-50 transition-colors"
            >
              Về trang chủ
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen bg-[#F9F9F7] pt-28 pb-24 flex items-center justify-center">
        <div className="text-center text-gray-500">Đang tải thông tin đơn hàng...</div>
      </main>
    }>
      <SuccessContent />
    </Suspense>
  );
}

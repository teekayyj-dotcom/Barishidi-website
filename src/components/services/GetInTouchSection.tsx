"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

import { StoreLocation } from "@/lib/api";

interface GetInTouchSectionProps {
  showrooms?: StoreLocation[];
}

export function GetInTouchSection({ showrooms = [] }: GetInTouchSectionProps) {
  const [locationType, setLocationType] = useState<"private" | "showroom">("showroom");

  return (
    <section className="max-w-4xl mx-auto px-6 md:px-12 lg:px-20 py-24 md:py-32">
      <div className="bg-[#f8f8f8] p-8 md:p-12 lg:p-16">
          <h3 className="text-3xl font-serif text-gray-900 mb-12">Đặt lịch tư vấn</h3>
          
          <form className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <input 
                  type="text" 
                  placeholder="Họ và tên" 
                  className="w-full bg-transparent border-b border-gray-300 py-3 text-[14px] text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-gray-900 transition-colors"
                />
              </div>
              <div>
                <input 
                  type="email" 
                  placeholder="Email" 
                  className="w-full bg-transparent border-b border-gray-300 py-3 text-[14px] text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-gray-900 transition-colors"
                />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <input 
                  type="tel" 
                  placeholder="Số điện thoại" 
                  className="w-full bg-transparent border-b border-gray-300 py-3 text-[14px] text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-gray-900 transition-colors"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <input 
                  type="date" 
                  className="w-full bg-transparent border-b border-gray-300 py-3 text-[14px] text-gray-400 focus:outline-none focus:border-gray-900 transition-colors"
                />
                <input 
                  type="time" 
                  className="w-full bg-transparent border-b border-gray-300 py-3 text-[14px] text-gray-400 focus:outline-none focus:border-gray-900 transition-colors"
                />
              </div>
            </div>

            {/* Location Type Selection */}
            <div className="pt-4">
              <p className="text-[13px] uppercase tracking-widest text-gray-500 mb-4 font-medium">Địa điểm xem sản phẩm</p>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setLocationType("showroom")}
                  className={cn(
                    "flex-1 py-3 px-4 border text-[13px] transition-colors",
                    locationType === "showroom" 
                      ? "border-gray-900 bg-gray-900 text-white" 
                      : "border-gray-300 text-gray-600 hover:border-gray-900 hover:text-gray-900 bg-white"
                  )}
                >
                  Tại Showroom
                </button>
                <button
                  type="button"
                  onClick={() => setLocationType("private")}
                  className={cn(
                    "flex-1 py-3 px-4 border text-[13px] transition-colors",
                    locationType === "private" 
                      ? "border-gray-900 bg-gray-900 text-white" 
                      : "border-gray-300 text-gray-600 hover:border-gray-900 hover:text-gray-900 bg-white"
                  )}
                >
                  Tại địa chỉ riêng
                </button>
              </div>
            </div>

            {/* Location Details */}
            <div>
              {locationType === "showroom" ? (
                <div className="relative">
                  <select defaultValue="" className="w-full bg-transparent border-b border-gray-300 py-3 text-[14px] text-gray-900 focus:outline-none focus:border-gray-900 transition-colors appearance-none cursor-pointer">
                    <option value="" disabled>Chọn showroom gần bạn nhất</option>
                    {showrooms.map((showroom) => (
                      <option key={showroom.name} value={showroom.name}>
                        {showroom.name} - {showroom.address}
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-500">
                      <polyline points="6 9 12 15 18 9"></polyline>
                    </svg>
                  </div>
                </div>
              ) : (
                <input 
                  type="text" 
                  placeholder="Nhập địa chỉ nhà riêng hoặc văn phòng của bạn" 
                  className="w-full bg-transparent border-b border-gray-300 py-3 text-[14px] text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-gray-900 transition-colors"
                />
              )}
            </div>

            <button 
              type="button"
              className="mt-8 bg-black text-white px-8 py-4 text-[12px] uppercase tracking-[0.15em] font-medium hover:bg-[#101826] transition-colors flex items-center justify-center gap-3 w-full sm:w-auto sm:min-w-[240px]"
            >
              Gửi yêu cầu
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
          </form>
        </div>
    </section>
  );
}

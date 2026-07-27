"use client";

import React, { useState } from "react";
import { FacebookIcon, InstagramIcon, LinkedInIcon, YoutubeIcon } from "@/components/common/icons";
import { cn } from "@/lib/utils";

import { StoreLocation } from "@/lib/api";

interface GetInTouchSectionProps {
  showrooms?: StoreLocation[];
}

export function GetInTouchSection({ showrooms = [] }: GetInTouchSectionProps) {
  const [locationType, setLocationType] = useState<"private" | "showroom">("showroom");

  return (
    <section className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20 py-24 md:py-32">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
        {/* Left Column (5/12 width on LG) */}
        <div className="flex flex-col justify-center lg:col-span-5">
          <span className="text-[11px] uppercase tracking-[0.2em] text-gray-500 mb-6 block">/ Liên hệ /</span>
          <h2 className="text-3xl md:text-4xl font-serif text-gray-900 leading-[1.3] mb-6">
            Sẵn sàng hỗ trợ và giải đáp thắc mắc
          </h2>
          <p className="text-gray-500 mb-16 text-[14px] leading-relaxed max-w-md">
            Đội ngũ chuyên viên của Barishidi Paris luôn túc trực để mang đến cho bạn trải nghiệm dịch vụ tốt nhất.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-10 gap-x-12">
            <div>
              <h4 className="text-[12px] uppercase tracking-[0.15em] font-medium text-gray-900 mb-4">Tổng đài</h4>
              <p className="text-sm text-gray-600 mb-1">+44 20 3901 2683</p>
              <p className="text-sm text-gray-600">1800 234 5678</p>
            </div>
            <div>
              <h4 className="text-[12px] uppercase tracking-[0.15em] font-medium text-gray-900 mb-4">Vị trí của chúng tôi</h4>
              <p className="text-sm text-gray-600 mb-1">Vincom Center, 72 Lê Thánh Tôn</p>
              <p className="text-sm text-gray-600">Quận 1, TP. Hồ Chí Minh</p>
            </div>
            <div>
              <h4 className="text-[12px] uppercase tracking-[0.15em] font-medium text-gray-900 mb-4">Email</h4>
              <p className="text-sm text-gray-600 hover:text-gray-900 transition-colors cursor-pointer">support@barishidi.com</p>
            </div>
            <div>
              <h4 className="text-[12px] uppercase tracking-[0.15em] font-medium text-gray-900 mb-4">Mạng xã hội</h4>
              <div className="flex gap-5 items-center">
                <a href="#" className="text-gray-500 hover:text-gray-900 transition-colors">
                  <FacebookIcon className="w-4 h-4" />
                </a>
                <a href="#" className="text-gray-500 hover:text-gray-900 transition-colors">
                  <InstagramIcon className="w-4 h-4" />
                </a>
                <a href="#" className="text-gray-500 hover:text-gray-900 transition-colors">
                  <YoutubeIcon className="w-4 h-4" />
                </a>
                <a href="#" className="text-gray-500 hover:text-gray-900 transition-colors">
                  <LinkedInIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (7/12 width on LG) */}
        <div className="bg-[#f8f8f8] p-8 md:p-12 lg:p-16 lg:col-span-7">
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
      </div>
    </section>
  );
}

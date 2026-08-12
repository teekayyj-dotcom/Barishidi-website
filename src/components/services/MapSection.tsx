"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { StoreLocation } from "@/lib/api";

interface MapSectionProps {
  showrooms?: StoreLocation[];
}

// Removed icons since they are no longer used in the new minimal design

export function MapSection({ showrooms = [] }: MapSectionProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [locationType, setLocationType] = useState<"private" | "showroom">("showroom");
  const formRef = React.useRef<HTMLFormElement>(null);

  const handleStoreClick = (index: number) => {
    setSelectedIndex(index);
    setLocationType("showroom");
    
    // Auto scroll to form
    if (formRef.current) {
      // Offset a bit for the fixed header
      const y = formRef.current.getBoundingClientRect().top + window.scrollY - 120;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  if (!showrooms || showrooms.length === 0) return null;

  const selectedShowroom = showrooms[selectedIndex];

  // A helper to generate Google Maps embed URL
  const getMapUrl = (address: string) => {
    return `https://maps.google.com/maps?q=${encodeURIComponent(address)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  };

  return (
    <section id="dat-lich-tu-van" className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20 py-24 md:py-32 border-t border-gray-200 scroll-mt-[100px]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
        
        {/* Left Column: Map */}
        <div className="order-2 lg:order-1 lg:col-span-7 relative h-[500px] lg:h-[600px] bg-[#f8f8f8] flex items-center justify-center overflow-hidden">
           <iframe 
             src={getMapUrl(selectedShowroom.address)}
             width="100%" 
             height="100%" 
             style={{ border: 0 }} 
             allowFullScreen 
             loading="lazy" 
             referrerPolicy="no-referrer-when-downgrade"
             className="absolute inset-0"
           ></iframe>

           {/* Floating Info Card */}
           <div className="absolute bottom-6 left-6 right-6 md:right-auto md:w-fit md:min-w-[400px] md:max-w-[500px] bg-white p-8 shadow-2xl z-10 flex flex-col">
             <h4 className="text-[14px] uppercase tracking-[0.1em] text-gray-900 font-medium mb-4">{selectedShowroom.name}</h4>
             <p className="text-[15px] text-gray-600 mb-3 leading-relaxed">{selectedShowroom.address}</p>
             <p className="text-[16px] text-gray-900 font-bold">{selectedShowroom.phoneNumber}</p>
           </div>
        </div>

        {/* Right Column: Booking Form */}
        <div className="order-1 lg:order-2 flex flex-col justify-center lg:col-span-5">
          <span className="text-[11px] uppercase tracking-[0.2em] text-gray-500 mb-6 block">/ Liên hệ /</span>
          <h2 className="text-3xl md:text-4xl font-serif text-gray-900 leading-[1.3] mb-8">
            Đặt lịch tư vấn
          </h2>

          <form ref={formRef} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <input 
                  type="tel" 
                  placeholder="Số điện thoại" 
                  className="w-full bg-transparent border-b border-gray-300 py-3 text-[14px] text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-gray-900 transition-colors"
                />
              </div>
              <div>
                <input 
                  type="date" 
                  className="w-full bg-transparent border-b border-gray-300 py-3 text-[14px] text-gray-400 focus:outline-none focus:border-gray-900 transition-colors"
                />
              </div>
              <div>
                <input 
                  type="time" 
                  className="w-full bg-transparent border-b border-gray-300 py-3 text-[14px] text-gray-400 focus:outline-none focus:border-gray-900 transition-colors"
                />
              </div>
            </div>

            {/* Location Type Selection */}
            <div className="pt-2">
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
                  <select 
                    value={selectedIndex} 
                    onChange={(e) => setSelectedIndex(Number(e.target.value))}
                    className="w-full bg-transparent border-b border-gray-300 py-3 text-[14px] text-gray-900 focus:outline-none focus:border-gray-900 transition-colors appearance-none cursor-pointer pr-8"
                  >
                    {showrooms.map((showroom, idx) => (
                      <option key={showroom.name} value={idx}>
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
              className="mt-6 bg-black text-white px-8 py-4 text-[12px] uppercase tracking-[0.15em] font-medium hover:bg-[#101826] transition-colors flex items-center justify-center gap-3 w-full sm:w-auto sm:min-w-[240px]"
            >
              Gửi yêu cầu
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
          </form>
        </div>
      </div>

      {/* List all showrooms as boxes */}
      <div className="mt-20 lg:mt-32 border-t border-gray-200 pt-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif text-gray-900 mb-4">Hệ thống cửa hàng</h2>
          <p className="text-[17px] text-gray-500">Khám phá không gian mua sắm sang trọng của Barishidi</p>
        </div>
        
        <div className="space-y-20 lg:space-y-32">
          {showrooms.map((showroom, idx) => (
            <div 
              key={idx} 
              className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-center cursor-pointer group"
              onClick={() => handleStoreClick(idx)}
            >
              {/* Column 1: Store Info */}
              <div className={cn("flex flex-col", idx % 2 === 1 ? "md:order-2" : "")}>
                <span className="text-[15px] uppercase tracking-[0.2em] text-gray-500 mb-6 block group-hover:text-black transition-colors">
                  / Cửa hàng {idx + 1} /
                </span>
                <h3 className="text-3xl md:text-4xl lg:text-[44px] font-serif text-gray-900 leading-tight mb-8 group-hover:text-accent transition-colors">
                  {showroom.name}
                </h3>
                
                <div className="space-y-6 text-gray-600">
                  <div>
                    <h4 className="text-[14px] uppercase tracking-[0.1em] font-medium text-gray-900 mb-2">
                      Địa chỉ
                    </h4>
                    <p className="text-[19px] leading-relaxed">
                      {showroom.address}
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="text-[14px] uppercase tracking-[0.1em] font-medium text-gray-900 mb-2">
                      Số điện thoại
                    </h4>
                    <p className="text-[20px] font-bold text-gray-900">
                      {showroom.phoneNumber}
                    </p>
                  </div>
                  
                  <div className="pt-6">
                    <span className="inline-block border-b border-gray-900 text-gray-900 text-[14px] font-medium uppercase tracking-[0.1em] pb-1 group-hover:text-accent group-hover:border-accent transition-all">
                      Chọn cửa hàng này để đặt lịch
                    </span>
                  </div>
                </div>
              </div>

              {/* Column 2: Store Image */}
              <div className={cn("relative aspect-[4/3] w-full bg-[#f8f8f8] overflow-hidden", idx % 2 === 1 ? "md:order-1" : "")}>
                {showroom.imageUrl ? (
                  <img 
                    src={showroom.imageUrl} 
                    alt={showroom.name}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-gray-400 text-[18px]">
                    Chưa có ảnh cửa hàng
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

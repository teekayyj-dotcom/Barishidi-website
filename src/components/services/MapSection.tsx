"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { StoreLocation } from "@/lib/api";

interface MapSectionProps {
  showrooms?: StoreLocation[];
}

const MapPinIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
)

const PhoneIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
)

export function MapSection({ showrooms = [] }: MapSectionProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [locationType, setLocationType] = useState<"private" | "showroom">("showroom");

  if (!showrooms || showrooms.length === 0) return null;

  const selectedShowroom = showrooms[selectedIndex];

  // A helper to generate Google Maps embed URL
  const getMapUrl = (address: string) => {
    return `https://maps.google.com/maps?q=${encodeURIComponent(address)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  };

  return (
    <section className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20 py-24 md:py-32 border-t border-gray-200">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
        
        {/* Left Column: Map */}
        <div className="lg:col-span-7 relative h-[500px] lg:h-[600px] bg-[#f8f8f8] flex items-center justify-center overflow-hidden">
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

           {/* Floating Info Card (Light Theme, matching GetInTouchSection) */}
           <div className="absolute bottom-6 left-6 right-6 md:right-auto md:w-[320px] bg-white p-8 shadow-2xl border border-gray-100 z-10 flex flex-col gap-6">
             <div>
                <h4 className="text-[12px] uppercase tracking-[0.15em] font-medium text-gray-900 mb-3">Địa chỉ</h4>
                <div className="flex items-start gap-4">
                  <MapPinIcon className="w-4 h-4 mt-1 text-gray-500 shrink-0" />
                  <p className="text-sm text-gray-600 leading-relaxed">{selectedShowroom.address}</p>
                </div>
             </div>
             <div>
                <h4 className="text-[12px] uppercase tracking-[0.15em] font-medium text-gray-900 mb-3">Liên hệ</h4>
                <div className="flex items-center gap-4">
                  <PhoneIcon className="w-4 h-4 text-gray-500 shrink-0" />
                  <p className="text-sm text-gray-600">{selectedShowroom.phoneNumber}</p>
                </div>
             </div>
           </div>
        </div>

        {/* Right Column: Booking Form */}
        <div className="flex flex-col justify-center lg:col-span-5">
          <span className="text-[11px] uppercase tracking-[0.2em] text-gray-500 mb-6 block">/ Liên hệ /</span>
          <h2 className="text-3xl md:text-4xl font-serif text-gray-900 leading-[1.3] mb-8">
            Đặt lịch tư vấn
          </h2>

          <form className="space-y-6">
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
    </section>
  );
}

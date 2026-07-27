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

        {/* Right Column: List of Showrooms */}
        <div className="flex flex-col justify-center lg:col-span-5">
          <span className="text-[11px] uppercase tracking-[0.2em] text-gray-500 mb-6 block">/ Hệ thống cửa hàng /</span>
          <h2 className="text-3xl md:text-4xl font-serif text-gray-900 leading-[1.3] mb-12">
            Khám phá các showroom
          </h2>

          <div className="flex flex-col gap-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
            {showrooms.map((showroom, index) => (
              <button
                key={showroom.name}
                onClick={() => setSelectedIndex(index)}
                className={cn(
                  "text-left p-6 border transition-all duration-300 flex items-center justify-between group",
                  selectedIndex === index 
                    ? "border-gray-900 bg-[#f8f8f8]" 
                    : "border-gray-200 hover:border-gray-900 bg-white"
                )}
              >
                <div className="pr-4">
                  <h4 className="text-[16px] font-serif text-gray-900 mb-2 group-hover:text-black">{showroom.name}</h4>
                  <p className="text-[13px] text-gray-500 line-clamp-1">{showroom.address}</p>
                </div>
                <div className={cn(
                  "w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-colors",
                  selectedIndex === index ? "border-gray-900 bg-gray-900 text-white" : "border-gray-300 text-gray-400 group-hover:border-gray-900 group-hover:text-gray-900"
                )}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

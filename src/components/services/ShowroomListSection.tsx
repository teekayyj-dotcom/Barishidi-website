"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { StoreLocation } from "@/lib/api";
import Link from "next/link";

interface ShowroomListSectionProps {
  showrooms?: StoreLocation[];
}

export function ShowroomListSection({ showrooms = [] }: ShowroomListSectionProps) {
  if (!showrooms || showrooms.length === 0) return null;

  return (
    <section className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20 py-24 md:py-32">
      <div className="text-center mb-16">
        <h2 className="text-5xl md:text-6xl font-serif text-gray-900 mb-4">Hệ thống showroom</h2>
        <p className="text-[17px] text-gray-500">Khám phá không gian mua sắm sang trọng của Barishidi</p>
      </div>
      
      <div className="space-y-20 lg:space-y-32">
        {showrooms.map((showroom, idx) => (
          <div 
            key={idx} 
            className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-center group"
          >
            {/* Column 1: Store Info */}
            <div className={cn("flex flex-col", idx % 2 === 1 ? "md:order-2" : "")}>
              <span className="text-[15px] uppercase tracking-[0.2em] text-gray-500 mb-6 block group-hover:text-black transition-colors">
                / Showroom {idx + 1} /
              </span>
              <h3 className="text-5xl md:text-6xl lg:text-[44px] font-serif text-gray-900 leading-tight mb-8 group-hover:text-accent transition-colors">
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
                  <Link href="/dich-vu#dat-lich-tu-van" className="inline-block border-b border-gray-900 text-gray-900 text-[14px] font-medium uppercase tracking-[0.1em] pb-1 group-hover:text-accent group-hover:border-accent transition-all">
                    Đặt lịch tư vấn tại đây
                  </Link>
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
                  Chưa có ảnh showroom
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

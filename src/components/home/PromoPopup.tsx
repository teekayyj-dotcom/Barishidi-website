"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface PromoPopupProps {
  info: {
    title: string;
    content: string;
    image: string | null;
  } | null;
}

export function PromoPopup({ info }: PromoPopupProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!info) return;

    // Check localStorage to see if user has already seen the popup
    const hasSeenPopup = localStorage.getItem("hasSeenPromoPopup");
    
    if (!hasSeenPopup) {
      // Show immediately as requested
      setIsOpen(true);
      // Mark as seen so it doesn't show again
      localStorage.setItem("hasSeenPromoPopup", "true");
    }
  }, [info]);

  if (!isOpen || !info) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={() => setIsOpen(false)}
      />
      
      {/* Popup Content */}
      <div className="relative z-10 w-full max-w-[1000px] bg-background shadow-2xl rounded-sm overflow-hidden flex flex-col md:flex-row animate-in fade-in zoom-in duration-300">
        
        {/* Close Button */}
        <button 
          onClick={() => setIsOpen(false)}
          className="absolute top-3 right-3 z-20 p-2 bg-black/10 hover:bg-black/20 text-white md:text-foreground md:bg-gray-100 md:hover:bg-gray-200 rounded-full transition-colors"
          aria-label="Đóng popup"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Image Section */}
        {info.image && (
          <div className="relative w-full md:w-1/2 aspect-square md:aspect-auto min-h-[300px] md:min-h-[500px]">
            <Image
              src={info.image}
              alt={info.title || "Promo"}
              fill
              className="object-cover"
            />
          </div>
        )}

        {/* Text Section */}
        <div className={cn(
          "w-full flex flex-col justify-center p-8 md:p-12 text-center",
          info.image ? "md:w-1/2" : "md:w-full"
        )}>
          <h2 className="text-3xl md:text-4xl font-serif text-primary mb-4 leading-tight">
            {info.title}
          </h2>
          
          <div 
            className="text-muted-foreground text-sm md:text-base leading-relaxed mb-8 prose prose-sm max-w-none"
            dangerouslySetInnerHTML={{ __html: info.content }}
          />

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/collections/sale"
              onClick={() => setIsOpen(false)}
              className="inline-flex justify-center border border-primary bg-primary text-primary-foreground px-8 py-3 text-[13px] uppercase tracking-widest hover:bg-transparent hover:text-primary transition-colors w-full sm:w-auto min-w-[160px]"
            >
              Khám Phá Ngay
            </Link>
            <button
              onClick={() => setIsOpen(false)}
              className="inline-flex justify-center border border-gray-300 bg-transparent text-gray-500 px-8 py-3 text-[13px] uppercase tracking-widest hover:bg-gray-100 hover:text-gray-900 transition-colors w-full sm:w-auto min-w-[160px]"
            >
              Bỏ qua
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

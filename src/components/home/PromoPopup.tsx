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
    link?: string;
    buttonText?: string;
  } | null;
}

export function PromoPopup({ info }: PromoPopupProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!info) return;

    // Check sessionStorage to see if user has already seen the popup in this session
    const hasSeenPopup = sessionStorage.getItem("hasSeenPromoPopup");
    
    if (!hasSeenPopup) {
      // Show immediately as requested
      setIsOpen(true);
      // Mark as seen so it doesn't show again this session
      sessionStorage.setItem("hasSeenPromoPopup", "true");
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
      <div className="relative z-10 w-full max-w-[800px] bg-background shadow-2xl rounded-sm overflow-hidden flex flex-col animate-in fade-in zoom-in duration-300">
        
        {/* Close Button */}
        <button 
          onClick={() => setIsOpen(false)}
          className="absolute top-3 right-3 z-20 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full transition-colors backdrop-blur-sm"
          aria-label="Đóng popup"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Image Section */}
        {info.image && (
          <Link
            href={info.link || "/collections/sale"}
            onClick={() => setIsOpen(false)}
            className="relative w-full aspect-[3/2] block cursor-pointer group overflow-hidden"
          >
            <Image
              src={info.image}
              alt={info.title || "Promo"}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </Link>
        )}

        {/* Text Section */}
        <div className="w-full flex flex-col justify-center p-6 md:p-8 text-center">
          <h2 className="text-3xl md:text-4xl font-serif text-primary mb-4 leading-tight lining-nums">
            {info.title.split('|').map((line, i, arr) => (
              <span key={i} className="block">
                {line.trim()}
              </span>
            ))}
          </h2>
          
          <div 
            className="text-muted-foreground text-sm md:text-base leading-relaxed mb-8 prose prose-sm max-w-none"
            dangerouslySetInnerHTML={{ __html: info.content }}
          />

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href={info.link || "/collections/sale"}
              onClick={() => setIsOpen(false)}
              className="inline-flex justify-center border border-primary bg-primary text-primary-foreground px-8 py-3 text-[13px] uppercase tracking-widest hover:bg-transparent hover:text-primary transition-colors w-full sm:w-auto min-w-[160px]"
            >
              {info.buttonText || "Khám Phá Ngay"}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import React from "react";
import Link from "next/link";
import { Phone, Mail, MessageCircle } from "lucide-react";

interface DirectContactSectionProps {
  contactInfo?: {
    title?: string;
    description?: string;
    phone: { label: string; url: string };
    email: { label: string; url: string };
    zalo: { label: string; url: string };
  } | null;
}

export function DirectContactSection({ contactInfo }: DirectContactSectionProps) {
  const phone = contactInfo?.phone || { label: "+84 988 988 988", url: "tel:+84988988988" };
  const email = contactInfo?.email || { label: "contact@barishidi.com", url: "mailto:contact@barishidi.com" };
  const zalo = contactInfo?.zalo || { label: "Chat ngay", url: "https://zalo.me" };
  const title = contactInfo?.title || "Liên hệ trực tiếp";
  const description = contactInfo?.description || "Đội ngũ chuyên viên của chúng tôi luôn sẵn sàng hỗ trợ bạn một cách nhanh chóng và tận tâm nhất. Vui lòng chọn phương thức liên lạc phù hợp với bạn.";

  return (
    <section id="lien-he-truc-tiep" className="bg-white px-6 md:px-12 lg:px-20 py-24 md:py-32 border-t border-gray-200 scroll-mt-[100px]">
      <div className="max-w-[1200px] mx-auto text-center flex flex-col items-center">
        <span className="text-[15px] uppercase tracking-[0.2em] text-gray-500 mb-6 block">/ Hỗ trợ /</span>
        <h2 className="text-6xl md:text-6xl font-serif text-gray-900 leading-[1.3] mb-6">
          {title}
        </h2>
        <p className="max-w-2xl text-[19px] text-gray-600 mb-16 leading-relaxed">
          {description}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
          {/* Phone Button */}
          <Link 
            href={phone.url}
            className="flex flex-col items-center justify-center p-8 border border-gray-200 hover:border-gray-900 group transition-all duration-300"
          >
            <div className="w-12 h-12 bg-[#f8f8f8] group-hover:bg-gray-900 text-gray-900 group-hover:text-white rounded-full flex items-center justify-center mb-6 transition-colors duration-300">
              <Phone className="w-5 h-5" />
            </div>
            <h3 className="text-[18px] uppercase tracking-[0.1em] font-medium text-gray-900 mb-3">Gọi điện thoại</h3>
            <p className="text-[19px] font-bold text-gray-900">{phone.label}</p>
          </Link>

          {/* Email Button */}
          <Link 
            href={email.url}
            className="flex flex-col items-center justify-center p-8 border border-gray-200 hover:border-gray-900 group transition-all duration-300"
          >
            <div className="w-12 h-12 bg-[#f8f8f8] group-hover:bg-gray-900 text-gray-900 group-hover:text-white rounded-full flex items-center justify-center mb-6 transition-colors duration-300">
              <Mail className="w-5 h-5" />
            </div>
            <h3 className="text-[18px] uppercase tracking-[0.1em] font-medium text-gray-900 mb-3">Gửi Email</h3>
            <p className="text-[19px] font-bold text-gray-900">{email.label}</p>
          </Link>

          {/* Zalo Button */}
          <Link 
            href={zalo.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center p-8 border border-gray-200 hover:border-gray-900 group transition-all duration-300"
          >
            <div className="w-12 h-12 bg-[#f8f8f8] group-hover:bg-gray-900 text-gray-900 group-hover:text-white rounded-full flex items-center justify-center mb-6 transition-colors duration-300">
              <MessageCircle className="w-5 h-5" />
            </div>
            <h3 className="text-[18px] uppercase tracking-[0.1em] font-medium text-gray-900 mb-3">Nhắn tin Zalo</h3>
            <p className="text-[19px] font-bold text-gray-900">{zalo.label}</p>
          </Link>
        </div>
      </div>
    </section>
  );
}

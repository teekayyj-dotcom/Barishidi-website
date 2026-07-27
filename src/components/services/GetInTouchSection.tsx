import React from "react";
import { FacebookIcon, InstagramIcon, LinkedInIcon, YoutubeIcon } from "@/components/common/icons";

export function GetInTouchSection() {
  return (
    <section className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20 py-24 md:py-32">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
        {/* Left Column */}
        <div className="flex flex-col justify-center">
          <span className="text-[11px] uppercase tracking-[0.2em] text-gray-500 mb-6 block">/ Liên hệ /</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-gray-900 leading-[1.1] mb-8">
            Chúng tôi luôn sẵn sàng hỗ trợ và giải đáp thắc mắc của bạn
          </h2>
          <p className="text-gray-500 mb-16 text-[15px] leading-relaxed max-w-md">
            Đội ngũ chuyên viên của Barishidi Paris luôn túc trực để mang đến cho bạn trải nghiệm dịch vụ tốt nhất. Hãy để lại thông tin hoặc liên hệ trực tiếp với chúng tôi.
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

        {/* Right Column */}
        <div className="bg-[#f8f8f8] p-8 md:p-12 lg:p-16">
          <h3 className="text-3xl font-serif text-gray-900 mb-4">Gửi tin nhắn</h3>
          <p className="text-[15px] text-gray-500 mb-12 leading-relaxed">
            Hãy cho chúng tôi biết nhu cầu của bạn, chúng tôi sẽ phản hồi trong thời gian sớm nhất.
          </p>

          <form className="space-y-8">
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
            <div>
              <input 
                type="text" 
                placeholder="Tiêu đề" 
                className="w-full bg-transparent border-b border-gray-300 py-3 text-[14px] text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-gray-900 transition-colors"
              />
            </div>
            <div>
              <textarea 
                placeholder="Lời nhắn" 
                rows={4}
                className="w-full bg-transparent border-b border-gray-300 py-3 text-[14px] text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-gray-900 transition-colors resize-none"
              />
            </div>

            <button 
              type="button"
              className="mt-8 bg-black text-white px-8 py-4 text-[12px] uppercase tracking-[0.15em] font-medium hover:bg-[#101826] transition-colors flex items-center justify-center gap-3 w-auto min-w-[200px]"
            >
              Gửi tin nhắn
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

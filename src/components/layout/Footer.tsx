"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import {
  ChevronDownIcon,
  InstagramIcon,
  FacebookIcon,
  YoutubeIcon,
} from "@/components/common/icons";

/* ─── Zalo SVG Icon ─── */
function ZaloIcon({ className, ...props }: any) {
  return (
    <Image
      src="/logo/zalo-icon.png"
      alt="Zalo"
      width={18}
      height={18}
      className={className}
      {...props}
    />
  );
}

/* ─── Footer Data ─── */
interface FooterColumn {
  title: string;
  items: { label: string; href?: string }[];
}

const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Thông tin về chúng tôi",
    items: [
      { label: "Tầng 10 tòa nhà HTP số 434 Trần Khát Chân – Hà Nội" },
      { label: "Gọi: 0916 684 166", href: "tel:0916684166" },
      { label: "Email: goldensun.com.vn", href: "mailto:contact@goldensun.com.vn" },
      { label: "Số ĐKKD: 0104855803" },
    ],
  },
  {
    title: "Khám phá Barishidi Paris",
    items: [
      { label: "Chất liệu tự nhiên", href: "/kham-pha/chat-lieu-tu-nhien" },
      { label: "Chính sách", href: "/chinh-sach" },
      { label: "Điều khoản dịch vụ", href: "/dieu-khoan-dich-vu" },
    ],
  },
  {
    title: "Dịch vụ",
    items: [
      { label: "Đặt lịch tư vấn", href: "/dich-vu#dat-lich-tu-van" },
      { label: "Bảo dưỡng sản phẩm", href: "/dich-vu#cac-dich-vu-doc-quyen" },
    ],
  },
];

const SOCIAL_LINKS = [
  { label: "Facebook", href: "https://www.facebook.com/barishidiparis", icon: <FacebookIcon className="w-[18px] h-[18px]" /> },
  { label: "Instagram", href: "https://www.instagram.com/barishidiparis/", icon: <InstagramIcon className="w-[18px] h-[18px]" /> },
  { label: "YouTube", href: "https://www.youtube.com/channel/UCnxA0zRb7wNX8bMRJQo06xg", icon: <YoutubeIcon className="w-[18px] h-[18px]" /> },
  { label: "Zalo", href: "https://zalo.me/3072543781322474904", icon: <ZaloIcon className="w-[18px] h-[18px]" /> },
];

export function Footer({ menus }: { menus?: any[] }) {
  const [expandedColumn, setExpandedColumn] = useState<number | null>(null);
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [subscribeStatus, setSubscribeStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setIsSubmitting(true);
    setSubscribeStatus("idle");
    
    try {
      const API_URL = process.env.NEXT_PUBLIC_WORDPRESS_API_URL || "https://cms.barishidi.com.vn/graphql";
      const REST_API_URL = API_URL.replace('/graphql', '/wp-json/barishidi/v1/subscribe');

      const response = await fetch(REST_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        setSubscribeStatus("success");
        setEmail("");
      } else {
        setSubscribeStatus("error");
      }
    } catch (error) {
      console.error(error);
      setSubscribeStatus("error");
    } finally {
      setIsSubmitting(false);
      setTimeout(() => {
        setSubscribeStatus("idle");
      }, 5000);
    }
  };

  // Fallback to hardcoded columns if menus are missing
  const displayColumns = FOOTER_COLUMNS.map((defaultCol, index) => {
    if (menus && menus[index]) {
      return menus[index];
    }
    return defaultCol;
  });

  return (
    <footer id="footercontent" className="bg-[#171717] text-[#fffaf2]">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20 pt-10 pb-10 md:pt-12 md:pb-12">

        {/* ── Row 1: Logo (left) + Social icons (right) ── */}
        <div className="flex items-center justify-between mb-8 md:mb-10">
          <Link href="/" className="block">
            <Image
              src="/logo/logo-white.png"
              alt="Barishidi Paris"
              width={100}
              height={50}
              className="h-10 md:h-12 w-auto opacity-90"
            />
          </Link>
          <div className="flex items-center gap-5">
            {SOCIAL_LINKS.map((social) => (
              <Link
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="text-[#fffaf2] hover:opacity-60 transition-opacity duration-300"
              >
                {social.icon}
              </Link>
            ))}
          </div>
        </div>

        {/* ── Row 2 Desktop: 3 columns left + right section ── */}
        <div className="hidden md:grid md:grid-cols-12 gap-12 lg:gap-16">

          {/* Col 1 — Thông tin */}
          <div className="col-span-3">
            <h4 className="text-[11px] tracking-[0.15em] uppercase font-medium mb-6 text-[#fffaf2]/80">
              {displayColumns[0].title}
            </h4>
            <ul className="space-y-3">
              {displayColumns[0].items.map((item: any) => (
                <li key={item.label}>
                  {item.href && item.href !== '#' ? (
                    <Link
                      href={item.href}
                      className="text-[12px] leading-[1.7] tracking-[0.02em] text-[#a3a3a3] hover:text-white transition-colors duration-300"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span className="text-[12px] leading-[1.7] tracking-[0.02em] text-[#a3a3a3]">
                      {item.label}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Col 2 — Khám phá */}
          <div className="col-span-2">
            <h4 className="text-[11px] tracking-[0.15em] uppercase font-medium mb-6 text-[#fffaf2]/80">
              {displayColumns[1].title}
            </h4>
            <ul className="space-y-3">
              {displayColumns[1].items.map((item: any) => (
                <li key={item.label}>
                  <Link
                    href={item.href && item.href !== '#' ? item.href : "#"}
                    className="text-[12px] leading-[1.7] tracking-[0.02em] text-[#a3a3a3] hover:text-white transition-colors duration-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Dịch vụ */}
          <div className="col-span-2">
            <h4 className="text-[11px] tracking-[0.15em] uppercase font-medium mb-6 text-[#fffaf2]/80">
              {displayColumns[2].title}
            </h4>
            <ul className="space-y-3">
              {displayColumns[2].items.map((item: any) => (
                <li key={item.label}>
                  <Link
                    href={item.href && item.href !== '#' ? item.href : "#"}
                    className="text-[12px] leading-[1.7] tracking-[0.02em] text-[#a3a3a3] hover:text-white transition-colors duration-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Newsletter */}
          <div className="col-span-5">
            <h4 className="text-[16px] md:text-[18px] font-serif tracking-[0.04em] text-[#fffaf2] mb-3">
              Đăng ký nhận tin
            </h4>
            <p className="text-[12px] tracking-[0.02em] text-[#a3a3a3] mb-6 leading-relaxed">
              Cập nhật bộ sưu tập mới nhất, câu chuyện thương hiệu và ưu đãi độc quyền từ Barishidi Paris.
            </p>
            <form
              onSubmit={handleSubscribe}
              className="flex items-stretch gap-0"
            >
              <div className="relative flex-1">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Nhập email của bạn"
                  required
                  disabled={isSubmitting}
                  className="w-full h-[44px] bg-transparent border border-[#444] px-4 text-[12px] tracking-[0.04em] text-[#fffaf2] placeholder:text-[#666] focus:outline-none focus:border-[#a3a3a3] transition-colors duration-300 disabled:opacity-50"
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="h-[44px] px-6 bg-white text-[#171717] text-[11px] tracking-[0.15em] uppercase font-medium hover:bg-[#e5e5e5] transition-colors duration-300 whitespace-nowrap disabled:opacity-70 flex items-center justify-center min-w-[100px]"
              >
                {isSubmitting ? (
                  <div className="w-4 h-4 border-2 border-[#171717] border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  "Đăng ký"
                )}
              </button>
            </form>
            {subscribeStatus === "success" && (
              <p className="text-green-400 text-[12px] mt-2 tracking-[0.02em]">
                Cảm ơn bạn đã đăng ký nhận tin!
              </p>
            )}
          </div>
        </div>

        {/* ── Mobile Accordions ── */}
        <div className="md:hidden space-y-4 mb-10">
          {displayColumns.map((col: any, idx: number) => {
            const isExpanded = expandedColumn === idx;
            return (
              <div
                key={col.title}
                className="border-b border-[#fffaf2]/10 pb-4"
              >
                <button
                  onClick={() => setExpandedColumn(isExpanded ? null : idx)}
                  className="w-full flex items-center justify-between text-left"
                  aria-expanded={isExpanded}
                >
                  <span className="text-[11px] tracking-[0.15em] uppercase font-medium text-[#fffaf2]/80">
                    {col.title}
                  </span>
                  <ChevronDownIcon
                    className={cn(
                      "w-4 h-4 text-[#a3a3a3] transition-transform duration-300",
                      isExpanded && "rotate-180"
                    )}
                  />
                </button>
                <div
                  className={cn(
                    "overflow-hidden transition-all duration-500 ease-in-out",
                    isExpanded ? "max-h-[500px] mt-4 opacity-100" : "max-h-0 opacity-0"
                  )}
                >
                  <ul className="space-y-3">
                    {col.items.map((item: any) => (
                      <li key={item.label}>
                        {item.href && item.href !== '#' ? (
                          <Link
                            href={item.href}
                            className="text-[12px] leading-[1.7] tracking-[0.02em] text-[#a3a3a3]"
                          >
                            {item.label}
                          </Link>
                        ) : (
                          <span className="text-[12px] leading-[1.7] tracking-[0.02em] text-[#a3a3a3]">
                            {item.label}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* ── Mobile Newsletter ── */}
        <div className="md:hidden mb-10 pb-8 border-b border-[#fffaf2]/10">
          <h4 className="text-[14px] font-serif tracking-[0.04em] text-[#fffaf2] mb-3">
            Đăng ký nhận tin
          </h4>
          <p className="text-[12px] tracking-[0.02em] text-[#a3a3a3] mb-6 leading-relaxed">
            Cập nhật bộ sưu tập mới nhất, câu chuyện thương hiệu và ưu đãi độc quyền từ Barishidi Paris.
          </p>
          <form
            onSubmit={handleSubscribe}
            className="flex items-stretch gap-0"
          >
            <div className="relative flex-1">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Nhập email của bạn"
                required
                disabled={isSubmitting}
                className="w-full h-[44px] bg-transparent border border-[#444] px-4 text-[12px] tracking-[0.04em] text-[#fffaf2] placeholder:text-[#666] focus:outline-none focus:border-[#a3a3a3] transition-colors duration-300 disabled:opacity-50"
              />
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="h-[44px] px-6 bg-white text-[#171717] text-[11px] tracking-[0.15em] uppercase font-medium hover:bg-[#e5e5e5] transition-colors duration-300 whitespace-nowrap disabled:opacity-70 flex items-center justify-center min-w-[90px]"
            >
              {isSubmitting ? (
                <div className="w-4 h-4 border-2 border-[#171717] border-t-transparent rounded-full animate-spin"></div>
              ) : (
                "Đăng ký"
              )}
            </button>
          </form>
          {subscribeStatus === "success" && (
            <p className="text-green-400 text-[12px] mt-2 tracking-[0.02em]">
              Cảm ơn bạn đã đăng ký nhận tin!
            </p>
          )}
        </div>
      </div>

      {/* ── Bottom Bar ── */}
      <div className="border-t border-[#333]">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20 py-6">
          <div className="flex flex-col md:flex-row items-center justify-center gap-3 text-[11px] tracking-[0.08em] text-[#a3a3a3]/60">
            <div className="flex items-center gap-2">
              <Link href="/chinh-sach" className="hover:text-white transition-colors duration-300">
                Chính sách bảo mật
              </Link>
              <span>•</span>
              <Link href="/dieu-khoan-dich-vu" className="hover:text-white transition-colors duration-300">
                Điều khoản dịch vụ
              </Link>
              <span>•</span>
              <span>© {new Date().getFullYear()} Barishidi Paris</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

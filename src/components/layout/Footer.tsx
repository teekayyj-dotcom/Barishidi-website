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
function ZaloIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 48 48"
      fill="currentColor"
      {...props}
    >
      <path d="M24 0C10.745 0 0 10.745 0 24s10.745 24 24 24 24-10.745 24-24S37.255 0 24 0zm6.988 33.33c-.36 0-1.24-.01-2.2-.01-1.56 0-2.06-.46-2.48-1.11-.54-.82-1.08-1.63-1.62-2.44-.22-.33-.46-.54-.88-.54h-.1v2.67c0 .86-.32 1.33-1.38 1.33h-.66c-3.76 0-7.1-1.6-9.62-4.94-3.42-4.52-5.02-10.22-5.18-10.78-.26-.88.18-1.34 1.08-1.34h2.18c.78 0 1.06.36 1.28 1.04.24.78.62 1.86 1.08 2.86 1.5 3.26 2.62 4.48 3.42 4.48.32 0 .46-.14.46-.96v-4.34c-.06-1.7-.68-1.84-.68-2.44 0-.3.26-.6.66-.6h3.86c.56 0 .76.3.76.92v5.84c0 .56.24.76.4.76.32 0 .58-.2 1.18-.8 1.72-1.92 2.94-4.88 2.94-4.88.16-.34.46-.92 1.2-.92h2.36c.84 0 1.04.44.84 1.02-.34 1.42-3.48 5.94-3.48 5.94-.26.4-.36.58 0 1.04.26.32 1.1 1.08 1.66 1.74 1.04 1.18 1.84 2.18 2.06 2.86.24.68-.1 1.04-.82 1.04h-1.52zm7.112-14.77c-1.76 0-2.88.66-3.52 1.94v-.02c-.06.12-.14.2-.26.2-.14 0-.22-.1-.22-.28v-1.24c0-.34-.14-.52-.46-.52h-1.32c-.34 0-.5.18-.5.52v13.04c0 .36.18.56.54.56h1.38c.38 0 .54-.2.54-.56v-4.78c0-.14.08-.24.2-.24.1 0 .18.06.26.2.68 1.16 1.82 1.8 3.36 1.8 2.72 0 4.44-2.14 4.44-5.42 0-3.2-1.76-5.2-4.44-5.2zm-.64 8.84c-1.66 0-2.68-1.36-2.68-3.52 0-2.28.92-3.66 2.58-3.66 1.58 0 2.52 1.32 2.52 3.54 0 2.28-.88 3.64-2.42 3.64z" />
    </svg>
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
      { label: "Đặt lịch tư vấn", href: "/dich-vu" },
      { label: "Bảo dưỡng sản phẩm", href: "/dich-vu" },
    ],
  },
];

const SOCIAL_LINKS = [
  { label: "Facebook", href: "https://www.facebook.com/barishidiparis", icon: <FacebookIcon className="w-[18px] h-[18px]" /> },
  { label: "Instagram", href: "https://www.instagram.com/barishidiparis/", icon: <InstagramIcon className="w-[18px] h-[18px]" /> },
  { label: "YouTube", href: "https://www.youtube.com/channel/UCnxA0zRb7wNX8bMRJQo06xg", icon: <YoutubeIcon className="w-[18px] h-[18px]" /> },
  { label: "Zalo", href: "https://zalo.me/3072543781322474904", icon: <ZaloIcon className="w-[18px] h-[18px]" /> },
];

export function Footer() {
  const [expandedColumn, setExpandedColumn] = useState<number | null>(null);

  return (
    <footer id="footercontent" className="bg-[#171717] text-[#fffaf2]">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20 pt-14 pb-10 md:pt-16 md:pb-12">

        {/* ── Row 1: Logo (left) + Social icons (right) ── */}
        <div className="flex items-center justify-between mb-10 md:mb-12">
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
              {FOOTER_COLUMNS[0].title}
            </h4>
            <ul className="space-y-3">
              {FOOTER_COLUMNS[0].items.map((item) => (
                <li key={item.label}>
                  {item.href ? (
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
              {FOOTER_COLUMNS[1].title}
            </h4>
            <ul className="space-y-3">
              {FOOTER_COLUMNS[1].items.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href || "#"}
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
              {FOOTER_COLUMNS[2].title}
            </h4>
            <ul className="space-y-3">
              {FOOTER_COLUMNS[2].items.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href || "#"}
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
              onSubmit={(e) => { e.preventDefault(); }}
              className="flex items-stretch gap-0"
            >
              <div className="relative flex-1">
                <input
                  type="email"
                  placeholder="Nhập email của bạn"
                  className="w-full h-[44px] bg-transparent border border-[#444] px-4 text-[12px] tracking-[0.04em] text-[#fffaf2] placeholder:text-[#666] focus:outline-none focus:border-[#a3a3a3] transition-colors duration-300"
                />
              </div>
              <button
                type="submit"
                className="h-[44px] px-6 bg-white text-[#171717] text-[11px] tracking-[0.15em] uppercase font-medium hover:bg-[#e5e5e5] transition-colors duration-300 whitespace-nowrap"
              >
                Đăng ký
              </button>
            </form>
          </div>
        </div>

        {/* ── Row 2 Mobile: Accordion ── */}
        <div className="md:hidden space-y-0">
          {FOOTER_COLUMNS.map((column, index) => (
            <div key={column.title} className="border-b border-[#333]">
              <button
                onClick={() =>
                  setExpandedColumn(expandedColumn === index ? null : index)
                }
                className="flex items-center justify-between w-full py-4 text-[#fffaf2]"
              >
                <span className="text-[11px] tracking-[0.15em] uppercase font-medium">
                  {column.title}
                </span>
                <ChevronDownIcon
                  className={cn(
                    "w-4 h-4 transition-transform duration-300",
                    expandedColumn === index && "rotate-180"
                  )}
                />
              </button>
              <ul
                className={cn(
                  "overflow-hidden transition-all duration-400",
                  expandedColumn === index
                    ? "max-h-[300px] opacity-100 pb-4"
                    : "max-h-0 opacity-0"
                )}
              >
                {column.items.map((item) => (
                  <li key={item.label} className="py-1.5">
                    {item.href ? (
                      <Link
                        href={item.href}
                        className="text-[12px] tracking-[0.02em] text-[#a3a3a3] hover:text-white transition-colors duration-300"
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <span className="text-[12px] tracking-[0.02em] text-[#a3a3a3]">
                        {item.label}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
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

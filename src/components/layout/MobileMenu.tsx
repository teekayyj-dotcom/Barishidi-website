"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { CloseIcon, ChevronDownIcon } from "@/components/common/icons";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  mainMenu?: any[] | null;
}

interface NavCategory {
  title: string;
  href: string;
  subcategories?: { title: string; href: string }[];
}

const NAV_CATEGORIES: NavCategory[] = [
  {
    title: "Sản phẩm mới",
    href: "/collections",
  },
  {
    title: "Quần Áo",
    href: "/collections/do-may-san",
    subcategories: [
      { title: "Tất cả quần áo", href: "/collections/do-may-san" },
      { title: "Áo phông", href: "/collections/ao-phong" },
      { title: "Áo sơ mi", href: "/collections/ao-so-mi" },
      { title: "Áo khoác", href: "/collections/ao-khoac" },
      { title: "Quần âu", href: "/collections/quan-au" },
    ],
  },
  {
    title: "Giày",
    href: "/collections/giay",
    subcategories: [
      { title: "Tất cả giày", href: "/collections/giay" },
      { title: "Giày da", href: "/collections/giay-da" },
      { title: "Giày lười", href: "/collections/giay-luoi" },
      { title: "Sneaker", href: "/collections/sneaker" },
    ],
  },
  {
    title: "Đồ da",
    href: "/collections/do-da",
    subcategories: [
      { title: "Tất cả đồ da", href: "/collections/do-da" },
      { title: "Túi xách", href: "/collections/tui-xach" },
      { title: "Ví da", href: "/collections/vi-da" },
      { title: "Thắt lưng", href: "/collections/that-lung" },
    ],
  },
  {
    title: "Phụ kiện",
    href: "/collections/phu-kien",
    subcategories: [
      { title: "Tất cả phụ kiện", href: "/collections/phu-kien" },
      { title: "Cà vạt", href: "/collections/ca-vat" },
      { title: "Kính mắt", href: "/collections/kinh-mat" },
    ],
  },
  { title: "Dịch vụ", href: "/dich-vu" },
  { title: "Khám phá", href: "/kham-pha" },
];

export function MobileMenu({ isOpen, onClose, mainMenu }: MobileMenuProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  
  // Normalize menu to format expected by MobileMenu
  const navCategories = mainMenu && mainMenu.length > 0 
    ? mainMenu.map(item => ({
        title: item.label,
        href: item.href,
        subcategories: item.subcategories?.length > 0 ? item.subcategories : undefined
      }))
    : NAV_CATEGORIES;

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={cn(
          "fixed inset-0 bg-black/40 z-[60] transition-opacity duration-300",
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={onClose}
      />

      {/* Menu Panel */}
      <nav
        id="mobile-menu"
        className={cn(
          "fixed top-0 left-0 h-full w-full max-w-[420px] bg-[#171717] text-[#fffaf2] z-[70] transform transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-y-auto",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
        aria-label="Main navigation"
      >
        {/* Close Button */}
        <div className="flex items-center justify-between h-[60px] px-6">
          <span className="font-serif text-2xl tracking-[0.2em] uppercase font-light">
            Menu
          </span>
          <button
            id="menu-close"
            onClick={onClose}
            className="p-1 hover:opacity-60 transition-opacity"
            aria-label="Close menu"
          >
            <CloseIcon className="w-6 h-6" />
          </button>
        </div>

        <div className="border-t border-[#333]" />

        {/* Category List */}
        <ul className="py-4">
          {navCategories.map((category, index) => (
            <li key={category.title}>
              {category.subcategories ? (
                <div>
                  <button
                    id={`nav-${category.title.toLowerCase().replace(/\s+/g, "-")}`}
                    onClick={() => toggleExpand(index)}
                    className="flex items-center justify-between w-full px-6 py-3.5 text-left text-[#fffaf2]"
                  >
                    <span className="text-[13px] tracking-[0.12em] uppercase font-normal">
                      {category.title}
                    </span>
                    <ChevronDownIcon
                      className={cn(
                        "w-4 h-4 transition-transform duration-300",
                        expandedIndex === index && "rotate-180"
                      )}
                    />
                  </button>
                  <ul
                    className={cn(
                      "overflow-hidden transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]",
                      expandedIndex === index
                        ? "max-h-[600px] opacity-100"
                        : "max-h-0 opacity-0"
                    )}
                  >
                    {category.subcategories.map((sub: any) => (
                      <li key={sub.title}>
                        <Link
                          href={sub.href}
                          className="uppercase block px-10 py-2.5 text-[12px] tracking-[0.08em] text-[#a3a3a3] hover:text-white transition-colors"
                          onClick={onClose}
                        >
                          {sub.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <Link
                  href={category.href}
                  className="block px-6 py-3.5 text-[13px] tracking-[0.12em] uppercase font-normal hover:opacity-60 transition-opacity text-[#fffaf2]"
                  onClick={onClose}
                >
                  {category.title}
                </Link>
              )}
            </li>
          ))}
        </ul>

        <div className="border-t border-[#333] mx-6" />

        {/* Secondary Links */}
        <div className="px-6 py-6 space-y-4">
          <Link
            href="#"
            className="block text-[12px] tracking-[0.1em] uppercase text-[#a3a3a3] hover:text-white transition-colors"
          >
            Sign in / Register
          </Link>
          <Link
            href="#"
            className="block text-[12px] tracking-[0.1em] uppercase text-[#a3a3a3] hover:text-white transition-colors"
          >
            Wish List (0)
          </Link>
          <Link
            href="#"
            className="block text-[12px] tracking-[0.1em] uppercase text-[#a3a3a3] hover:text-white transition-colors"
          >
            Contact Us
          </Link>
          <Link
            href="#"
            className="block text-[12px] tracking-[0.1em] uppercase text-[#a3a3a3] hover:text-white transition-colors"
          >
            Find a Store
          </Link>
        </div>
      </nav>
    </>
  );
}

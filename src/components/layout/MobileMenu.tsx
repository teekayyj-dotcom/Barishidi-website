"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { CloseIcon } from "@/components/common/icons";

// We need a Left Arrow icon for the back button
function ChevronLeftIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter" {...props}>
      <polyline points="15 18 9 12 15 6"></polyline>
    </svg>
  );
}

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  mainMenu?: any[] | null;
  categories?: any[];
  initialCategoryProducts?: Record<string, any[]>;
}

interface NavCategory {
  title: string;
  href: string;
  slug?: string;
  heroImage?: string;
  subcategories?: { title: string; href: string; image?: string }[];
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

export function MobileMenu({ isOpen, onClose, mainMenu, categories = [], initialCategoryProducts = {} }: MobileMenuProps) {
  const [activePanelIndex, setActivePanelIndex] = useState<number | null>(null);
  
  // Normalize menu to format expected by MobileMenu
  const navCategories = mainMenu && mainMenu.length > 0 
    ? mainMenu.map(item => {
        let subcategories = item.subcategories?.length > 0 ? item.subcategories : undefined;
        let heroImage = undefined;
        
        if (item.slug && categories.length > 0) {
          const mainCat = categories.find(c => c.slug === item.slug);
          if (mainCat) {
            heroImage = mainCat.imageUrl;
          }
          
          const subs = categories.filter(c => c.parentSlug === item.slug);
          if (subs.length > 0) {
            subcategories = subs.map(sub => ({
              title: sub.name || sub.title || sub.label || "Sub",
              href: `/collections/${sub.slug}`,
              image: sub.imageUrl
            }));
            
            // Add a "View all" option at the beginning
            subcategories.unshift({
              title: `Tất cả ${item.title || item.label || ""}`,
              href: item.href,
              image: heroImage
            });
          }
        }
        
        return {
          slug: item.slug,
          title: item.title || item.label || "Menu",
          href: item.href,
          heroImage,
          subcategories
        };
      })
    : NAV_CATEGORIES;

  const handleClose = () => {
    setActivePanelIndex(null);
    onClose();
  };

  const activeCategory = activePanelIndex !== null ? navCategories[activePanelIndex] : null;
  if (activeCategory?.slug && initialCategoryProducts[activeCategory.slug]) {
    console.log("MOBILE MENU PRODUCTS for", activeCategory.slug, initialCategoryProducts[activeCategory.slug].map(p => p.image));
  }
  // console.log("activeCategory", activeCategory);

  return (
    <>
      {/* Backdrop */}
      <div
        className={cn(
          "fixed inset-0 bg-black/40 z-[60] transition-opacity duration-500 lg:hidden",
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={handleClose}
      />


      {/* Menu Wrapper (Handles open/close and clipping) */}
      <div 
        id="mobile-menu-container"
        className={cn(
          "fixed top-0 left-0 h-[100dvh] w-full z-[70] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden lg:hidden",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Main Menu Panel */}
        <nav
          id="mobile-menu"
          className={cn(
            "absolute inset-0 bg-[#171717] text-[#fffaf2] transform transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden flex flex-col",
            activePanelIndex === null ? "translate-x-0" : "-translate-x-full"
          )}
          aria-label="Main navigation"
        >

        {/* Close Button */}
        <div className="flex items-center justify-between h-[60px] px-8 flex-shrink-0">
          <span className="font-serif text-[22px] tracking-[0.1em] font-light">
            Menu
          </span>
          <button
            onClick={handleClose}
            className="p-1 hover:opacity-60 transition-opacity"
            aria-label="Close menu"
          >
            <CloseIcon className="w-6 h-6" />
          </button>
        </div>

        <div className="overflow-y-auto overscroll-none flex-grow flex flex-col">
          {/* Category List */}
          <ul className="py-6">
            {navCategories.map((category, index) => (
              <li key={category.title}>
                {category.subcategories ? (
                  <button
                    onClick={() => setActivePanelIndex(index)}
                    className="flex items-center justify-between w-full px-8 py-4 text-left text-[#fffaf2] hover:bg-white/5 transition-colors group"
                  >
                    <span className="font-serif text-[20px] tracking-[0.05em] font-light group-hover:pl-2 transition-all duration-300">
                      {category.title}
                    </span>
                  </button>
                ) : (
                  <Link
                    href={category.href}
                    className="block px-8 py-4 font-serif text-[20px] tracking-[0.05em] font-light text-[#fffaf2] hover:bg-white/5 transition-all duration-300 hover:pl-2"
                    onClick={handleClose}
                  >
                    {category.title}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          <div className="border-t border-[#333] mx-8" />

          {/* Secondary Links */}
          <div className="px-8 py-8 space-y-5 flex-shrink-0">
            <Link href="#" className="block font-sans text-[13px] tracking-[0.1em] uppercase text-[#a3a3a3] hover:text-white transition-colors">
              Sign in / Register
            </Link>
            <Link href="/wishlist" className="block font-sans text-[13px] tracking-[0.1em] uppercase text-[#a3a3a3] hover:text-white transition-colors" onClick={handleClose}>
              Wish List
            </Link>
            <Link href="/dich-vu" className="block font-sans text-[13px] tracking-[0.1em] uppercase text-[#a3a3a3] hover:text-white transition-colors" onClick={handleClose}>
              Contact Us
            </Link>
            <Link href="/showroom" className="block font-sans text-[13px] tracking-[0.1em] uppercase text-[#a3a3a3] hover:text-white transition-colors" onClick={handleClose}>
              Find a Store
            </Link>
          </div>
        </div>
      </nav>

        {/* Subcategory Drill-down Panel */}
        <div
          className={cn(
            "absolute inset-0 bg-[#171717] text-[#fffaf2] transform transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col",
            activePanelIndex !== null ? "translate-x-0" : "translate-x-full"
          )}
        >
        {/* Header with Back & Close */}
        <div className="flex items-center justify-between h-[60px] px-6 flex-shrink-0">
          <button
            onClick={() => setActivePanelIndex(null)}
            className="flex items-center gap-2 p-1 hover:opacity-60 transition-opacity text-[#fffaf2]"
          >
            <ChevronLeftIcon className="w-5 h-5" />
            <span className="font-serif text-[18px] tracking-[0.05em] font-light">
              {activeCategory?.title}
            </span>
          </button>
          <button
            onClick={handleClose}
            className="p-1 hover:opacity-60 transition-opacity"
            aria-label="Close menu"
          >
            <CloseIcon className="w-6 h-6" />
          </button>
        </div>

        <div className="overflow-y-auto overscroll-none flex-grow flex flex-col">
          <ul className="py-6 flex-grow">
            {activeCategory?.subcategories?.map((sub: any, idx: number) => (
              <li key={sub.title} className={cn(idx === 0 ? "mb-4" : "")}>
                <Link
                  href={sub.href}
                  className="block px-8 py-3 font-serif text-[17px] tracking-[0.05em] font-light text-[#fffaf2] hover:bg-white/5 transition-colors"
                  onClick={handleClose}
                >
                  {sub.title}
                </Link>
              </li>
            ))}
          </ul>
          

          {/* 3 Featured Products for Category */}
          {activeCategory?.slug && initialCategoryProducts[activeCategory.slug] && initialCategoryProducts[activeCategory.slug].length > 0 && (
            <div className="w-full px-8 pb-8 pt-2">
              <h3 className="text-[#a3a3a3] uppercase text-[11px] tracking-[0.1em] font-sans mb-4">Sản phẩm nổi bật</h3>
              <div className="flex flex-col gap-4">
                {initialCategoryProducts[activeCategory.slug].slice(0, 3).map((product: any, idx: number) => (
                  <Link href={`/product/${product.slug}`} key={product.databaseId || idx} className="flex gap-4 group cursor-pointer" onClick={handleClose}>
                    <div className="w-[60px] h-[80px] bg-[#111] overflow-hidden flex-shrink-0">
                      <img 
                        src={typeof product.image === 'string' ? product.image : (product.image?.sourceUrl || product.image?.node?.sourceUrl || product.image?.src || "/images/banner-phong-cach-phoi-do.webp")} 
                        alt={product.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                      />
                    </div>
                    <div className="flex flex-col justify-center">
                      <span className="uppercase text-[12px] font-sans text-white group-hover:text-[#a3a3a3] transition-colors duration-300 line-clamp-2">
                        {product.name}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>

      </div>
    </>
  );
}

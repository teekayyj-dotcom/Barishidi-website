"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { CloseIcon, ChevronDownIcon } from "@/components/common/icons";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

interface NavCategory {
  title: string;
  href: string;
  subcategories?: { title: string; href: string }[];
}

const NAV_CATEGORIES: NavCategory[] = [
  {
    title: "New Arrivals",
    href: "#",
    subcategories: [
      { title: "All New Arrivals", href: "#" },
      { title: "New Shoes", href: "#" },
      { title: "New Bags", href: "#" },
      { title: "New Ready-to-wear", href: "#" },
      { title: "New Small Leather Goods & Accessories", href: "#" },
    ],
  },
  {
    title: "Shoes",
    href: "#",
    subcategories: [
      { title: "All Shoes", href: "#" },
      { title: "Oxfords", href: "#" },
      { title: "Derbies & Buckle Shoes", href: "#" },
      { title: "Loafers", href: "#" },
      { title: "Boots", href: "#" },
      { title: "Sneakers", href: "#" },
      { title: "Sandals", href: "#" },
    ],
  },
  {
    title: "Leather Goods",
    href: "#",
    subcategories: [
      { title: "All Bags", href: "#" },
      { title: "Briefcases", href: "#" },
      { title: "Messenger bags", href: "#" },
      { title: "Backpacks", href: "#" },
      { title: "Tote bags", href: "#" },
      { title: "Travel bags", href: "#" },
      { title: "All Small Leather Goods", href: "#" },
      { title: "Cardholders", href: "#" },
      { title: "Wallets", href: "#" },
      { title: "Belts", href: "#" },
    ],
  },
  {
    title: "Ready-to-wear",
    href: "#",
    subcategories: [
      { title: "All Ready-to-wear", href: "#" },
      { title: "Leatherwear", href: "#" },
      { title: "Coats & Blousons", href: "#" },
      { title: "Jackets & Suits", href: "#" },
      { title: "Knitwear & Sweatshirts", href: "#" },
      { title: "Shirts", href: "#" },
      { title: "Polos & Tshirts", href: "#" },
      { title: "Trousers & Bermudas", href: "#" },
    ],
  },
  { title: "Gifts", href: "#" },
  { title: "Personalization & Services", href: "#" },
  { title: "Discover Berluti", href: "#" },
];

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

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
          "fixed top-0 left-0 h-full w-full max-w-[420px] bg-white z-[70] transform transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-y-auto",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
        aria-label="Main navigation"
      >
        {/* Close Button */}
        <div className="flex items-center justify-between h-[60px] px-6">
          <span className="font-serif text-lg tracking-[0.2em] uppercase font-light">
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

        <div className="border-t border-[#e5e5e5]" />

        {/* Category List */}
        <ul className="py-4">
          {NAV_CATEGORIES.map((category, index) => (
            <li key={category.title}>
              {category.subcategories ? (
                <div>
                  <button
                    id={`nav-${category.title.toLowerCase().replace(/\s+/g, "-")}`}
                    onClick={() => toggleExpand(index)}
                    className="flex items-center justify-between w-full px-6 py-3.5 text-left"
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
                    {category.subcategories.map((sub) => (
                      <li key={sub.title}>
                        <Link
                          href={sub.href}
                          className="block px-10 py-2.5 text-[12px] tracking-[0.08em] text-[#666] hover:text-black transition-colors"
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
                  className="block px-6 py-3.5 text-[13px] tracking-[0.12em] uppercase font-normal hover:opacity-60 transition-opacity"
                  onClick={onClose}
                >
                  {category.title}
                </Link>
              )}
            </li>
          ))}
        </ul>

        <div className="border-t border-[#e5e5e5] mx-6" />

        {/* Secondary Links */}
        <div className="px-6 py-6 space-y-4">
          <Link
            href="#"
            className="block text-[12px] tracking-[0.1em] uppercase text-[#666] hover:text-black transition-colors"
          >
            Sign in / Register
          </Link>
          <Link
            href="#"
            className="block text-[12px] tracking-[0.1em] uppercase text-[#666] hover:text-black transition-colors"
          >
            Wish List (0)
          </Link>
          <Link
            href="#"
            className="block text-[12px] tracking-[0.1em] uppercase text-[#666] hover:text-black transition-colors"
          >
            Contact Us
          </Link>
          <Link
            href="#"
            className="block text-[12px] tracking-[0.1em] uppercase text-[#666] hover:text-black transition-colors"
          >
            Find a Store
          </Link>
        </div>
      </nav>
    </>
  );
}

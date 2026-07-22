"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  MenuIcon,
  SearchIcon,
  HeartIcon,
  UserIcon,
  ShoppingBagIcon,
} from "@/components/common/icons";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { MegaMenu } from "@/components/layout/MegaMenu";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP);
}

const NAVIGATION_LINKS = [
  "Sản phẩm mới",
  "Đồ may sẵn",
  "Giày",
  "Đồ da",
  "Phụ kiện",
  "Quà tặng",
  "Dịch vụ",
  "Khám phá",
];
interface HeaderProps {
  transparentOnTop?: boolean;
}

export function Header({ transparentOnTop = true }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isHeaderHovered, setIsHeaderHovered] = useState(false);
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);
  const [headerState, setHeaderState] = useState<'top' | 'hidden-instant' | 'hidden-animated' | 'visible'>('top');
  const hoverTimeout = useRef<NodeJS.Timeout | null>(null);
  const lastScrollY = useRef(0);
  const headerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (!headerRef.current) return;
    
    gsap.killTweensOf(headerRef.current);
    
    if (headerState === 'hidden-instant') {
      gsap.set(headerRef.current, { yPercent: -100 });
    } else if (headerState === 'hidden-animated') {
      gsap.to(headerRef.current, { yPercent: -100, duration: 0.6, ease: "power3.inOut" });
    } else if (headerState === 'visible') {
      gsap.fromTo(
        headerRef.current,
        { yPercent: -100 },
        { yPercent: 0, duration: 0.8, ease: "power3.out" }
      );
    } else if (headerState === 'top') {
      gsap.set(headerRef.current, { yPercent: 0 });
    }
  }, [headerState]);

  const handleMouseEnter = (link: string) => {
    if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
    setHoveredMenu(link);
  };

  const handleMouseLeave = () => {
    if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
    hoverTimeout.current = setTimeout(() => {
      setHoveredMenu(null);
    }, 150);
  };

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;

          if (currentScrollY <= 5) {
            setHeaderState('top');
            lastScrollY.current = currentScrollY;
          } else if (Math.abs(currentScrollY - lastScrollY.current) > 5) {
            const isScrollingDown = currentScrollY > lastScrollY.current;
            
            setHeaderState((prevState) => {
              if (isScrollingDown) {
                // Scrolling DOWN: Keep it 'top' so it naturally scrolls away if we were already at the top
                if (prevState === 'top' && currentScrollY <= 120) return 'top';
                
                // If we scroll down past 120px from 'top', hide instantly to avoid jumping
                if (prevState === 'top') return 'hidden-instant';
                
                // If we scroll down from sticky header, animate it out
                return 'hidden-animated';
              } else {
                // Scrolling UP: Always show the sticky header if we are not at the absolute top
                return 'visible';
              }
            });
            
            lastScrollY.current = currentScrollY;
          }
          
          ticking = false;
        });
        ticking = true;
      }
    };
    
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const isTransparent = transparentOnTop && headerState === 'top' && !isHeaderHovered && hoveredMenu === null && !isMenuOpen;
  const positionClass = headerState === 'top' ? 'absolute' : 'fixed';

  return (
    <>
      {/* Main Header */}
      <header
        id="main-header"
        ref={headerRef}
        onMouseEnter={() => setIsHeaderHovered(true)}
        onMouseLeave={() => setIsHeaderHovered(false)}
        className={cn(
          "w-full top-0 z-50 transition-colors duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
          positionClass,
          isTransparent ? "text-white" : "text-[var(--barishidi-header-fg)]"
        )}
      >
        {/* Solid Background Layer */}
        <div 
          className={cn(
            "absolute inset-0 w-full h-full bg-[var(--barishidi-header-bg)] shadow-[0_1px_0_0_#e5e5e5] transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] -z-10",
            isTransparent ? "opacity-0" : "opacity-100"
          )} 
        />
        
        {/* Gradient Background Layer */}
        <div 
          className={cn(
            "absolute inset-0 w-full h-full bg-gradient-to-b from-black/60 to-transparent transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] -z-10",
            isTransparent ? "opacity-100" : "opacity-0"
          )} 
        />
        {/* Top Row: Logo & Icons */}
        <div className="flex items-center h-[70px] md:h-[80px] px-4 md:px-8 lg:px-12 relative">
          {/* Left — Mobile Menu Toggle */}
          <div className="flex items-center gap-4 md:hidden absolute left-4 z-10">
            <button
              id="menu-toggle"
              onClick={() => setIsMenuOpen(true)}
              className="p-1 hover:opacity-60 transition-opacity"
              aria-label="Open menu"
            >
              <MenuIcon className="w-6 h-6" />
            </button>
          </div>
          
          {/* Center / Left — Logo */}
          <Link
            href="/"
            id="barishidi-logo"
            className={cn(
              "absolute top-1/2 -translate-y-1/2 transition-[left,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] z-10",
              isTransparent 
                ? "left-1/2 -translate-x-1/2 md:left-8 lg:left-12 md:translate-x-0" 
                : "left-1/2 -translate-x-1/2"
            )}
          >
            <span className={cn(
              "font-serif text-[28px] md:text-[36px] tracking-[0.1em] font-medium transition-colors duration-150",
              isTransparent ? "text-white" : "text-[var(--barishidi-header-fg)]"
            )}>
              Barishidi
            </span>
          </Link>

          {/* Right — Icons */}
          <div className="flex items-center justify-end gap-3 md:gap-5 absolute right-4 md:right-8 lg:right-12 top-1/2 -translate-y-1/2 z-10">
            <button
              id="search-toggle"
              className="p-1 hover:opacity-60 transition-opacity"
              aria-label="Search"
            >
              <SearchIcon className="w-5 h-5 md:w-[18px] md:h-[18px]" />
            </button>
            <Link
              href="#"
              id="wishlist-link"
              className="p-1 hover:opacity-60 transition-opacity hidden sm:block"
              aria-label="Wishlist"
            >
              <HeartIcon className="w-5 h-5 md:w-[18px] md:h-[18px]" />
            </Link>
            <Link
              href="#"
              id="user-link"
              className="p-1 hover:opacity-60 transition-opacity hidden sm:block"
              aria-label="Profile"
            >
              <UserIcon className="w-5 h-5 md:w-[18px] md:h-[18px]" />
            </Link>
            <Link
              href="#"
              id="cart-link"
              className="p-1 hover:opacity-60 transition-opacity"
              aria-label="Shopping bag"
            >
              <ShoppingBagIcon className="w-5 h-5 md:w-[18px] md:h-[18px]" />
            </Link>
          </div>

          {/* Navigation Links (Visible when transparent) */}
          <div className={cn(
            "hidden md:flex items-center justify-center gap-8 absolute left-1/2 -translate-x-1/2 transition-all duration-500",
            isTransparent ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none translate-y-2"
          )}>
            {NAVIGATION_LINKS.map((link) => (
              <Link
                key={link}
                href="#"
                onMouseEnter={() => handleMouseEnter(link)}
                onMouseLeave={handleMouseLeave}
                className={cn(
                  "text-[13px] tracking-widest font-sans transition-colors duration-150 pb-3 border-b-2",
                  hoveredMenu === link
                    ? "text-white border-white"
                    : "text-white/80 border-transparent hover:text-white"
                )}
              >
                {link}
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom Row: Navigation (Desktop only, visible when NOT transparent) */}
        <div className={cn(
          "hidden md:flex items-center justify-center gap-8 relative transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] overflow-hidden",
          isTransparent ? "h-0 opacity-0 pb-0" : "h-[40px] opacity-100 pb-3"
        )}>
          {NAVIGATION_LINKS.map((link) => (
            <Link
              key={link}
              href="#"
              onMouseEnter={() => handleMouseEnter(link)}
              onMouseLeave={handleMouseLeave}
              className={cn(
                "text-[13px] tracking-widest font-sans transition-colors duration-150 pb-3 border-b-2",
                isTransparent
                  ? hoveredMenu === link
                    ? "text-white border-white"
                    : "text-white/80 border-transparent hover:text-white"
                  : hoveredMenu === link 
                    ? "text-[var(--barishidi-header-fg)] border-[var(--barishidi-header-fg)]"
                    : "text-[var(--barishidi-text-secondary)] border-transparent hover:text-[var(--barishidi-header-fg)]"
              )}
            >
              {link}
            </Link>
          ))}
        </div>
        
        {/* Mega Menu Dropdowns */}
        <MegaMenu 
          isOpen={hoveredMenu !== null} 
          onMouseEnter={() => {
            if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
          }} 
          onMouseLeave={handleMouseLeave} 
        />
      </header>

      {/* Mobile Menu Overlay */}
      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
}

"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import {
  MenuIcon,
  SearchIcon,
  HeartIcon,
  ShoppingBagIcon,
} from "@/components/common/icons";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { MegaMenu } from "@/components/layout/MegaMenu";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { CategoryData, PostData } from "@/lib/api";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

import { SearchBar } from "@/components/SearchBar";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP);
}

const NAVIGATION_LINKS = [
  { label: "Sản phẩm mới", href: "/collections", slug: "san-pham-moi" },
  { label: "Quần Áo", href: "/collections/do-may-san", slug: "do-may-san" },
  { label: "Giày", href: "/collections/giay", slug: "giay" },
  { label: "Đồ da", href: "/collections/do-da", slug: "do-da" },
  { label: "Phụ kiện", href: "/collections/phu-kien", slug: "phu-kien" },
  { label: "Dịch vụ", href: "/dich-vu", slug: "dich-vu" },
  { label: "Khám phá", href: "/kham-pha", slug: "kham-pha" },
];

interface HeaderProps {
  transparentOnTop?: boolean;
  categories?: CategoryData[];
  posts?: PostData[];
  services?: PostData[];
  initialCategoryProducts?: Record<string, any[]>;
  menuBanners?: { sale: string | null, lookbook: string | null, sanPhamMoi: string | null };
  searchData?: { featuredProducts: any[], topCategories: any[] };
  mainMenu?: { label: string, href: string, slug: string }[] | null;
  showrooms?: any[];
}

export function Header({ transparentOnTop = true, categories = [], posts = [], services = [], initialCategoryProducts = {}, menuBanners, searchData = { featuredProducts: [], topCategories: [] }, mainMenu, showrooms = [] }: HeaderProps) {
  const pathname = usePathname();
  const isHomePage = pathname === '/';
  const isCategoryPage = pathname.startsWith('/collections/') && pathname !== '/collections';
  const isServicesPage = pathname === '/dich-vu';
  const isTransparentRoute = isHomePage || isCategoryPage || isServicesPage;
  
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isHeaderHovered, setIsHeaderHovered] = useState(false);
  const [hoveredMenu, setHoveredMenu] = useState<{ label: string, slug: string } | null>(null);
  const [headerState, setHeaderState] = useState<'top' | 'hidden-instant' | 'hidden-animated' | 'visible'>('top');
  const hoverTimeout = useRef<NodeJS.Timeout | null>(null);
  const lastScrollY = useRef(0);
  const headerRef = useRef<HTMLElement>(null);
  
  const [prevCartCount, setPrevCartCount] = useState(cartCount);
  const [prevWishlistCount, setPrevWishlistCount] = useState(wishlistCount);
  
  const navLinks = mainMenu && mainMenu.length > 0 ? mainMenu : NAVIGATION_LINKS;

  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Show header when cart or wishlist count increases
  useEffect(() => {
    if (cartCount > prevCartCount || wishlistCount > prevWishlistCount) {
      if (headerState === 'hidden-animated' || headerState === 'hidden-instant') {
        setHeaderState('visible');
      }
    }
    setPrevCartCount(cartCount);
    setPrevWishlistCount(wishlistCount);
  }, [cartCount, wishlistCount, headerState]);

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

  const handleMouseEnter = (link: { label: string, slug: string }) => {
    if (hoverTimeout.current) {
      clearTimeout(hoverTimeout.current);
    }
    setHoveredMenu(link);
    setIsHeaderHovered(true);
  }; const handleMouseLeave = () => {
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

          if (currentScrollY <= 0) {
            setHeaderState('top');
            lastScrollY.current = currentScrollY;
          } else if (Math.abs(currentScrollY - lastScrollY.current) > 5) {
            const isScrollingDown = currentScrollY > lastScrollY.current;
            
            setHeaderState((prevState) => {
              if (isScrollingDown) {
                // Keep header visible at the very top
                if (currentScrollY <= 100) return 'top';
                
                // Animate out smoothly when scrolling down past 100px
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
      // iOS Safari fix
      document.body.classList.add('mobile-menu-open');
    } else {
      document.body.style.overflow = "";
      document.body.classList.remove('mobile-menu-open');
    }
    return () => {
      document.body.style.overflow = "";
      document.body.classList.remove('mobile-menu-open');
    };
  }, [isMenuOpen]);

  // Trạng thái về bố cục (layout): khi ở trên cùng thì là trạng thái mặc định (để tính toán độ trong suốt)
  const isTopState = headerState === 'top' && !isHeaderHovered && hoveredMenu === null && !isMenuOpen && !isSearchOpen;
  
  // Ẩn menu điều hướng ở vị trí mặc định (Top)
  const isNavHidden = isTopState;
  
  // Trạng thái về màu sắc (color): chỉ trong suốt ở trang chủ và trang chi tiết danh mục
  const isTransparent = isTransparentRoute && transparentOnTop && isTopState;
  
  const positionClass = headerState === 'top' && isTransparentRoute ? 'absolute' : 'fixed';

  return (
    <>
      {/* Spacer cho các trang không phải trang chủ để Header không đè lên nội dung */}
      {!isTransparentRoute && <div className="h-[70px] md:h-[80px] w-full" />}
      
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
            "absolute top-0 left-0 w-full h-[150%] md:h-[200%] bg-gradient-to-b from-black/60 via-black/20 to-transparent transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] -z-10 pointer-events-none",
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
              className="p-1 hover:opacity-60 transition-opacity flex items-center"
              aria-label="Open menu"
            >
              <span className="uppercase text-[13px] tracking-widest font-sans">MENU</span>
            </button>
          </div>
          
          {/* Center / Left — Logo */}
          <Link
            href="/"
            id="barishidi-logo"
            className={cn(
              "absolute top-1/2 -translate-y-1/2 transition-[left,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] z-10 left-1/2 -translate-x-1/2"
            )}
          >
            <div className={cn(
              "relative w-[160px] h-[40px] md:w-[200px] md:h-[50px] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] origin-center",
              isNavHidden ? "scale-[1.15] md:scale-[1.2] translate-y-2" : "scale-100 translate-y-0"
            )}>
              <Image
                src="/logo/logo-white@1.5x.png"
                alt="Barishidi Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
          </Link>

          {/* Right — Icons */}
          <div className="flex items-center justify-end gap-3 md:gap-5 absolute right-4 md:right-8 lg:right-12 top-1/2 -translate-y-1/2 z-10">
            <button
              id="search-toggle"
              onClick={() => setIsSearchOpen(true)}
              className="p-1 hover:opacity-60 transition-opacity"
              aria-label="Search"
            >
              <SearchIcon className="w-5 h-5 md:w-[18px] md:h-[18px]" />
            </button>
            <Link
              href="/wishlist"
              id="wishlist-link"
              className="p-1 hover:opacity-60 transition-opacity hidden sm:block relative"
              aria-label="Wishlist"
            >
              <HeartIcon className="w-5 h-5 md:w-[18px] md:h-[18px]" />
              {isMounted && wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <Link
              href="/cart"
              id="cart-link"
              className="p-1 hover:opacity-60 transition-opacity relative"
              aria-label="Shopping bag"
            >
              <ShoppingBagIcon className="w-5 h-5 md:w-[18px] md:h-[18px]" />
              {isMounted && cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Bottom Row: Navigation */}
        <div className={cn(
          "hidden md:flex items-center justify-center gap-8 relative transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] overflow-hidden",
          isNavHidden ? "h-0 opacity-0 pb-0" : "h-[40px] opacity-100 pb-3"
        )}>
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onMouseEnter={() => handleMouseEnter(link)}
              onMouseLeave={handleMouseLeave}
              onClick={() => setHoveredMenu(null)}
              className={cn(
                "uppercase text-[13px] tracking-widest font-sans transition-colors duration-700 hover:duration-150 pb-3 border-b-2",
                isTransparent
                  ? (hoveredMenu as any)?.label === link.label
                    ? "text-white border-white"
                    : "text-white/80 border-transparent hover:text-white"
                  : (hoveredMenu as any)?.label === link.label 
                    ? "text-[var(--barishidi-header-fg)] border-[var(--barishidi-header-fg)]"
                    : "text-[var(--barishidi-header-fg)] border-transparent opacity-80 hover:opacity-100 hover:border-[var(--barishidi-header-fg)]"
              )}
            >
              {link.label}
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
          categories={categories}
          posts={posts}
          services={services}
          hoveredSlug={hoveredMenu?.slug}
          hoveredMenu={hoveredMenu}
          initialCategoryProducts={initialCategoryProducts}
          menuBanners={menuBanners}
          showrooms={showrooms}
          onClick={() => setHoveredMenu(null)}
        />
      </header>

      {/* Mobile Menu Overlay */}
      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} mainMenu={navLinks} categories={categories} initialCategoryProducts={initialCategoryProducts} />

      {/* Search Drawer Overlay */}
      <SearchBar 
        isOpen={isSearchOpen} 
        onClose={() => setIsSearchOpen(false)} 
        isTransparent={isTransparent}
        initialFeaturedProducts={searchData.featuredProducts}
        initialTopCategories={searchData.topCategories}
      />
    </>
  );
}

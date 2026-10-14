import Link from "next/link";
import { cn } from "@/lib/utils";
import { CategoryData, PostData } from "@/lib/api";
import { getProductsByCategorySlug } from "@/lib/api";
import { useState, useEffect } from "react";

interface MegaMenuProps {
  isOpen: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  categories?: CategoryData[];
  posts?: PostData[];
  services?: PostData[];
  hoveredSlug?: string;
  hoveredMenu?: any;
  initialCategoryProducts?: Record<string, any[]>;
  menuBanners?: { sale: string | null, lookbook: string | null, sanPhamMoi: string | null };
  showrooms?: any[];
  onClick?: () => void;
}

export function MegaMenu({ isOpen, onMouseEnter, onMouseLeave, categories = [], posts = [], services = [], showrooms = [], hoveredSlug, hoveredMenu, initialCategoryProducts = {}, menuBanners, onClick }: MegaMenuProps) {
  const [hoveredSubSlug, setHoveredSubSlug] = useState<string | null>(null);
  const [fetchedProducts, setFetchedProducts] = useState<Record<string, any[]>>({});

  // Luôn gộp data từ server (initialCategoryProducts) và data fetch thêm ở client
  const categoryProducts = { ...initialCategoryProducts, ...fetchedProducts };

  // Reset hoveredSubSlug when menu closes
  useEffect(() => {
    if (!isOpen) {
      setHoveredSubSlug(null);
    }
  }, [isOpen]);

  // Xác định danh mục đang được active để hiển thị ảnh bên phải
  const activeCategory = hoveredSubSlug 
    ? categories.find(c => c.slug === hoveredSubSlug) 
    : categories.find(c => c.slug === hoveredSlug);

  // 1. Aggressive Hover-based fetch (Tải ngay danh mục cha VÀ tất cả danh mục con khi vừa hover)
  useEffect(() => {
    if (!hoveredSlug) return;
    
    // Gom tất cả các slug liên quan (danh mục chính đang hover + tất cả danh mục con của nó)
    const slugsToFetch = [
      hoveredSlug,
      ...categories.filter(c => c.parentSlug === hoveredSlug).map(c => c.slug)
    ];
    
    if (hoveredSubSlug && !slugsToFetch.includes(hoveredSubSlug)) {
      slugsToFetch.push(hoveredSubSlug);
    }
    
    slugsToFetch.forEach(slug => {
      setFetchedProducts(prev => {
        // Nếu đã có data hoặc đang fetch (mảng rỗng) thì bỏ qua
        if (prev[slug] !== undefined || initialCategoryProducts[slug] !== undefined) return prev;
        
        // Fetch song song ngay lập tức
        getProductsByCategorySlug(slug).then(products => {
          if (products && products.length > 0) {
            setFetchedProducts(current => ({ ...current, [slug]: products }));
          }
        });
        return { ...prev, [slug]: [] };
      });
    });
  }, [hoveredSlug, hoveredSubSlug, categories, initialCategoryProducts]);

  // 2. Background Pre-fetch (tải trước tuần tự sau khi web đã load xong 2s để không gây lag mượt mà)
  useEffect(() => {
    if (!categories || categories.length === 0) return;
    
    let isMounted = true;
    const timer = setTimeout(async () => {
      for (const category of categories) {
        if (!isMounted) break;
        
        const slug = category.slug;
        
        // Kiểm tra xem đã fetch chưa (dùng callback để lấy state mới nhất)
        let alreadyFetched = false;
        setFetchedProducts(prev => {
          if (prev[slug] !== undefined || initialCategoryProducts[slug] !== undefined) {
            alreadyFetched = true;
            return prev;
          }
          return { ...prev, [slug]: [] }; // Đánh dấu là đang fetch
        });
        
        if (alreadyFetched) continue;
        
        try {
          const products = await getProductsByCategorySlug(slug);
          if (products && products.length > 0 && isMounted) {
            setFetchedProducts(prev => ({ ...prev, [slug]: products }));
          }
        } catch (error) {
          // Ignore
        }
      }
    }, 2500); // Đợi 2.5s cho mượt
    
    return () => {
      isMounted = false;
      clearTimeout(timer);
    };
  }, [categories]);

  // 3. Image Preloader (lưu cache hình ảnh vào bộ nhớ trình duyệt để hover không bị delay)
  useEffect(() => {
    let isMounted = true;
    
    // Đợi trang load xong hoàn toàn (khoảng 3s) rồi mới preload ảnh để không ảnh hưởng tốc độ tải trang ban đầu
    const timer = setTimeout(() => {
      if (!isMounted) return;
      
      const urlsToPreload = new Set<string>();
      
      // Ảnh danh mục
      categories.forEach(c => {
        if (c.imageUrl) urlsToPreload.add(c.imageUrl);
      });
      
      // Ảnh banner mega menu
      if (menuBanners?.sale) urlsToPreload.add(menuBanners.sale);
      if (menuBanners?.lookbook) urlsToPreload.add(menuBanners.lookbook);
      if (menuBanners?.sanPhamMoi) urlsToPreload.add(menuBanners.sanPhamMoi);
      
      // Ảnh dịch vụ & showroom
      services.forEach(s => {
        if (s.image) urlsToPreload.add(s.image);
      });
      showrooms.forEach(s => {
        if (s.imageUrl) urlsToPreload.add(s.imageUrl);
      });
      
      // Ảnh sản phẩm đã fetch
      Object.values(categoryProducts).forEach(productsList => {
        productsList.forEach(p => {
          if (p.image?.sourceUrl) urlsToPreload.add(p.image.sourceUrl);
        });
      });

      // Bắt đầu preload
      urlsToPreload.forEach(url => {
        const img = new window.Image();
        img.src = url;
      });
      
    }, 3000);
    
    return () => {
      isMounted = false;
      clearTimeout(timer);
    };
  }, [categories, menuBanners, services, showrooms, categoryProducts]);

  // Lọc lấy các danh mục con của mục đang được hover
  let subCategories = categories.filter(c => c.parentSlug === hoveredSlug);
  if (hoveredMenu && hoveredMenu.subcategories && hoveredMenu.subcategories.length > 0) {
    subCategories = hoveredMenu.subcategories.map((sub: any) => ({
      id: sub.slug || sub.href,
      name: sub.title,
      slug: sub.slug || sub.href.split('/').filter(Boolean).pop(),
    }));
  }

  
  // Có hiển thị phần "Khám phá theo danh mục" hay không?
  const hasSubCategories = subCategories.length > 0;

  const displayImage = activeCategory?.imageUrl 
    || (hoveredSlug === 'san-pham-moi' ? menuBanners?.sanPhamMoi : null) 
    || "/images/hero-banner.png";
  const displayName = activeCategory?.name || (hoveredSlug === 'san-pham-moi' ? "Sản phẩm mới" : hoveredMenu?.label || "Khám phá");

  const fallbackDichVuItems = [
    {
      id: 'dv-1',
      title: "Các dịch vụ độc quyền",
      href: "/dich-vu#dat-lich-tu-van",
      image: "/images/care-repair.png"
    },
    {
      id: 'dv-2',
      title: "Đặt lịch tư vấn",
      href: "/dich-vu#dat-lich-tu-van",
      image: "/images/editorial-artisan.png"
    },
    {
      id: 'dv-3',
      title: "Liên hệ trực tiếp",
      href: "/dich-vu#dat-lich-tu-van",
      image: "/images/hero-banner.png"
    }
  ];

  const dichVuItems = services && services.length > 0
    ? services.slice(0, 4).map(s => ({
        id: s.id,
        title: s.title,
        href: "/dich-vu#dat-lich-tu-van",
        image: s.image || "/images/care-repair.png"
      }))
    : fallbackDichVuItems;

  const showroomItems = showrooms && showrooms.length > 0
    ? showrooms.slice(0, 4).map((s, idx) => ({
        id: `showroom-${idx}`,
        title: s.name,
        href: "/showroom",
        image: s.imageUrl || "/images/hero-banner.png"
      }))
    : [];

  let displayItems: any[] = posts;
  if (hoveredSlug === 'dich-vu') {
    displayItems = dichVuItems;
  } else if (hoveredSlug === 'showroom') {
    displayItems = showroomItems;
  }

  return (
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onClick={onClick}
      className={cn(
        "absolute left-0 top-full w-full bg-[var(--barishidi-header-bg)] shadow-xl transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] origin-top grid",
        isOpen 
          ? "opacity-100 grid-rows-[1fr] visible pointer-events-auto border-t border-[#e5e5e5]" 
          : "opacity-0 grid-rows-[0fr] invisible pointer-events-none border-t-0"
      )}
    >
      <div className="overflow-hidden">
        {hoveredSlug === 'kham-pha' || hoveredSlug === 'dich-vu' || hoveredSlug === 'showroom' ? (
          <div className={cn(
            "w-full px-4 md:px-8 lg:px-12 xl:px-16 py-12 grid gap-6 lg:gap-10",
            displayItems.length === 1 ? "grid-cols-1" :
            displayItems.length === 2 ? "grid-cols-2" :
            displayItems.length === 3 ? "grid-cols-3" : "grid-cols-4"
          )}>
            {displayItems.map(post => (
              <Link key={post.id} href={post.href} className="relative h-[350px] md:h-[400px] group overflow-hidden block bg-[#f5f5f5]">
                <img 
                  src={post.image || "/images/banner-phong-cach-phoi-do.webp"} 
                  alt={post.title} 
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500"></div>
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-white">
                  <h2 className="font-serif text-[18px] md:text-[22px] tracking-wide uppercase drop-shadow-md">
                    {post.title}
                  </h2>
                </div>
              </Link>
            ))}
            {hoveredSlug === 'kham-pha' && posts.length === 0 && (
              <div className="col-span-full py-12 text-center text-[var(--barishidi-text-secondary)] text-lg">
                Chưa có bài viết khám phá nào.
              </div>
            )}
            {hoveredSlug === 'showroom' && showroomItems.length === 0 && (
              <div className="col-span-full py-12 text-center text-[var(--barishidi-text-secondary)] text-lg">
                Chưa có dữ liệu showroom.
              </div>
            )}
          </div>
        ) : (
          <div className="w-full px-4 md:px-8 lg:px-12 xl:px-16 py-12 grid grid-cols-4 gap-6 lg:gap-10 xl:gap-16">
          
          {/* Column 1 */}
          <div>
            <h3 className="text-[11px] font-sans tracking-[0.15em] text-white/70 uppercase mb-6">
              Khám phá theo danh mục
            </h3>
            <ul className="space-y-4">
              <li onMouseEnter={() => setHoveredSubSlug(null)}>
                <Link href={hoveredSlug === 'san-pham-moi' ? '/collections' : `/collections/${hoveredSlug}`} className="inline-block uppercase text-[14px] font-sans text-white hover:scale-105 transition-transform duration-300">
                  Xem tất cả
                </Link>
              </li>
              {subCategories.map(category => (
                <li 
                  key={category.id}
                  onMouseEnter={() => setHoveredSubSlug(category.slug)}
                >
                  <Link href={`/collections/${category.slug}`} className="inline-block uppercase text-[14px] font-sans text-white hover:scale-105 transition-transform duration-300">
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
  
          {/* Column 2 */}
          <div className="min-h-[400px]">
            <h3 className="text-[11px] font-sans tracking-[0.15em] text-white/70 uppercase mb-6">
              Sản phẩm mới nhất
            </h3>
            <div className="space-y-6">
              {(categoryProducts[activeCategory?.slug || hoveredSlug || ""] || []).slice(0, 3).map((product: any, idx: number) => (
                <Link href={`/product/${product.slug}`} key={product.databaseId || idx} className="flex gap-4 group cursor-pointer">
                  <div className="w-[80px] h-[100px] bg-gray-200 overflow-hidden flex-shrink-0">
                    <img 
                      src={typeof product.image === 'string' ? product.image : (product.image?.sourceUrl || product.image?.node?.sourceUrl || product.image?.src || "/images/banner-phong-cach-phoi-do.webp")} 
                      alt={product.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                  </div>
                  <div className="flex flex-col justify-center">
                    <span className="uppercase text-[14px] font-sans text-white group-hover:scale-105 transition-transform duration-300 inline-block mb-2 line-clamp-2">
                      {product.name}
                    </span>
                    <span className="text-[11px] font-sans text-white uppercase tracking-wider border-b border-[#e5e5e5] group-hover:border-white group-hover:scale-105 transition-all inline-block w-fit pb-0.5 origin-left">
                      Khám phá thêm
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
  
          {/* Column 3 */}
          <div className="flex flex-col gap-6 h-full min-h-[400px]">
            {/* Thumbnail 1 */}
            <Link href="/collections/sale" className="relative flex-1 group overflow-hidden cursor-pointer">
              <img src={menuBanners?.sale || "/images/hero-banner.png"} alt="End of season sale" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-500"></div>
              <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center text-white">
                <h2 className="font-serif text-[18px] lg:text-[22px] uppercase drop-shadow-md">
                  End of<br/>season sale
                </h2>
              </div>
            </Link>
            
            {/* Thumbnail 2 */}
            <Link href="/kham-pha/cam-nang" className="relative flex-1 group overflow-hidden cursor-pointer">
              <img src={menuBanners?.lookbook || "/images/banner-phong-cach-phoi-do.webp"} alt="Cẩm nang phối đồ" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-500"></div>
              <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center text-white">
                <h2 className="font-serif text-[18px] lg:text-[22px] uppercase drop-shadow-md">
                  Cẩm nang<br/>phối đồ
                </h2>
              </div>
            </Link>
          </div>
  
          {/* Column 4 */}
          <div className="relative h-full min-h-[400px] bg-gray-200 group overflow-hidden cursor-pointer">
            <img 
              key={displayImage} // Force re-render for smooth transition if needed, or rely on src change
              src={displayImage} 
              alt={displayName} 
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                if (!target.src.includes('/images/hero-banner.png')) {
                  target.src = "/images/hero-banner.png";
                }
              }}
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-500"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-white">
              <h2 className="font-serif text-[26px] md:text-[30px] lg:text-[34px] tracking-[0.05em] uppercase mb-6 drop-shadow-md leading-tight">
                {displayName.split(' ').map((word: string, i: number, arr: string[]) => 
                  i === Math.floor(arr.length / 2) ? <span key={i}><br/>{word} </span> : <span key={i}>{word} </span>
                )}
              </h2>
              <Link href={activeCategory ? `/collections/${activeCategory.slug}` : (hoveredMenu?.href || "/collections")} className="text-[11px] font-sans uppercase tracking-[0.15em] border border-white/80 px-6 py-3 hover:bg-white hover:text-black transition-colors duration-300">
                Khám phá ngay
              </Link>
            </div>
          </div>
          </div>
        )}
      </div>
    </div>
  );
}

import { HeroSection } from "@/components/home/HeroSection";
import { CollectionSlider } from "@/components/home/CollectionSlider";
import { ProductCarousel } from "@/components/home/ProductCarousel";

import { ServicesSection } from "@/components/home/ServicesSection";
import { HomeVideo } from "@/components/home/HomeVideo";
import { SaleBannerSection } from "@/components/home/SaleBannerSection";
import { PromoPopup } from "@/components/home/PromoPopup";
import { getFeaturedProducts, getAllCategories, getHeaderMenu, getHomeVideo, getExclusiveServices, getSaleBannerInfo, getLookbooks, getPromoPopupInfo } from "@/lib/api";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const lookbooks = await getLookbooks();
  const latestLookbook = lookbooks?.[0];
  const newCollectionImage = latestLookbook?.featuredImage?.node?.sourceUrl 
    || latestLookbook?.lookbookFields?.thumbnailImage?.node?.sourceUrl;

  if (newCollectionImage) {
    return {
      openGraph: {
        images: [{ url: newCollectionImage }],
      },
      twitter: {
        images: [newCollectionImage],
      }
    };
  }
  return {};
}

export default async function Home() {
  const products = await getFeaturedProducts();
  const categories = await getAllCategories();
  const headerMenu = await getHeaderMenu();
  const homeVideoUrl = await getHomeVideo();
  const exclusiveServices = await getExclusiveServices();
  const saleBannerInfo = await getSaleBannerInfo();
  const promoPopupInfo = await getPromoPopupInfo();

  // Đồng bộ Collection Slider với Header Menu (chỉ lấy các mục có ảnh từ danh mục)
  let sliderCollections: any[] = [];
  
  if (headerMenu && headerMenu.length > 0) {
    sliderCollections = headerMenu
      .map((item: any) => {
        // Tìm danh mục sản phẩm (WooCommerce) tương ứng với menu item
        const cat = categories.find(c => c.slug === item.slug);
        
        // Chỉ lấy những mục tìm thấy trong Product Categories và có sẵn ảnh
        if (cat && cat.imageUrl) {
          return {
            id: item.slug,
            title: item.label || cat.name,
            image: cat.imageUrl,
            href: item.href || `/collections/${item.slug}`
          };
        }
        return null;
      })
      .filter((item: any) => item !== null); // Lọc bỏ những mục null (vd: Dịch vụ, Khám phá nếu không có ảnh/không phải category)
  } else {
    // Fallback phòng trường hợp lỗi menu
    const fallbackSlugs = ['san-pham-moi', 'do-may-san', 'giay', 'do-da', 'phu-kien'];
    sliderCollections = categories
      .filter(cat => cat.imageUrl && fallbackSlugs.includes(cat.slug))
      .map(cat => ({
        id: cat.slug,
        title: cat.name,
        image: cat.imageUrl!,
        href: `/collections/${cat.slug}`
      }));
  }


  return (
    <main className="relative w-full">
      <PromoPopup info={promoPopupInfo} />
      <HeroSection />
      <HomeVideo videoUrl={homeVideoUrl} />
      
      <div className="relative z-10 bg-white">
        {sliderCollections.length > 0 && <CollectionSlider collections={sliderCollections} />}
        <SaleBannerSection bannerInfo={saleBannerInfo} />
        {products.filter(p => p.stockStatus !== 'OUT_OF_STOCK').length > 0 && (
          <ProductCarousel products={products.filter(p => p.stockStatus !== 'OUT_OF_STOCK')} />
        )}
        <ServicesSection services={exclusiveServices || undefined} />
      </div>
    </main>
  );
}

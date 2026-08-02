import { HeroSection } from "@/components/home/HeroSection";
import { ProductCarousel } from "@/components/home/ProductCarousel";
import { ServicesSection } from "@/components/home/ServicesSection";
import { HomeParallaxHandler } from "@/components/home/HomeParallaxHandler";
import { getFeaturedProducts } from "@/lib/api";

export default async function Home() {
  const products = await getFeaturedProducts();

  return (
    <main className="relative w-full">
      <HomeParallaxHandler />
      <HeroSection />
      
      <div className="relative z-10 bg-white">
        {products.filter(p => p.stockStatus !== 'OUT_OF_STOCK').length > 0 && (
          <ProductCarousel products={products.filter(p => p.stockStatus !== 'OUT_OF_STOCK')} />
        )}
        <ServicesSection />
      </div>
    </main>
  );
}


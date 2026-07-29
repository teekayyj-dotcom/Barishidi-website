import { HeroSection } from "@/components/home/HeroSection";
import { CollectionSlider } from "@/components/home/CollectionSlider";
import { ProductCarousel } from "@/components/home/ProductCarousel";
import { ServicesSection } from "@/components/home/ServicesSection";
import { HomeParallaxHandler } from "@/components/home/HomeParallaxHandler";
import { getFeaturedProducts, getAllCategories } from "@/lib/api";

export default async function Home() {
  const products = await getFeaturedProducts();
  const categories = await getAllCategories();

  // Create collections from WP categories that have images
  const sliderCollections = categories
    .filter(cat => cat.imageUrl)
    .map(cat => ({
      id: cat.slug,
      title: cat.name,
      image: cat.imageUrl!,
      href: `/collections/${cat.slug}`
    }));

  return (
    <main className="relative w-full">
      <HomeParallaxHandler />
      <HeroSection />
      
      <div className="relative z-10 bg-white">
        {sliderCollections.length > 0 && <CollectionSlider collections={sliderCollections} />}
        {products.filter(p => p.stockStatus !== 'OUT_OF_STOCK').length > 0 && (
          <ProductCarousel products={products.filter(p => p.stockStatus !== 'OUT_OF_STOCK')} />
        )}
        <ServicesSection />
      </div>
    </main>
  );
}

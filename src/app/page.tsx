import { HeroSection } from "@/components/home/HeroSection";
import { CollectionSlider } from "@/components/home/CollectionSlider";
import { ProductCarousel } from "@/components/home/ProductCarousel";
import { ServicesSection } from "@/components/home/ServicesSection";
import { Newsletter } from "@/components/home/Newsletter";
import { getProducts, getAllCategories } from "@/lib/api";

export default async function Home() {
  const products = await getProducts();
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
    <>
      <HeroSection />
      {sliderCollections.length > 0 && <CollectionSlider collections={sliderCollections} />}
      {products.length > 0 && <ProductCarousel products={products} />}
      <ServicesSection />
      <Newsletter />
    </>
  );
}

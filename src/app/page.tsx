import { HeroSection } from "@/components/home/HeroSection";
import { CollectionSlider } from "@/components/home/CollectionSlider";
import { ProductCarousel } from "@/components/home/ProductCarousel";
import { ServicesSection } from "@/components/home/ServicesSection";
import { Newsletter } from "@/components/home/Newsletter";
import { getProducts } from "@/lib/api";

export default async function Home() {
  const products = await getProducts();

  return (
    <>
      <HeroSection />
      <CollectionSlider />
      {products.length > 0 && <ProductCarousel products={products} />}
      <ServicesSection />
      <Newsletter />
    </>
  );
}

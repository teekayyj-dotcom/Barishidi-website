import { HeroSection } from "@/components/home/HeroSection";
import { CollectionSlider } from "@/components/home/CollectionSlider";
import { ProductCarousel } from "@/components/home/ProductCarousel";
import { ServicesSection } from "@/components/home/ServicesSection";
import { Newsletter } from "@/components/home/Newsletter";

export default function Home() {
  return (
    <>
      <HeroSection />
      <CollectionSlider />
      <ProductCarousel />
      <ServicesSection />
      <Newsletter />
    </>
  );
}

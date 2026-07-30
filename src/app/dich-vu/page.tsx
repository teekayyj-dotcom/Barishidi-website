import Image from "next/image";
import { MapSection } from "@/components/services/MapSection";
import { DirectContactSection } from "@/components/services/DirectContactSection";
import { getShowrooms, getContactInfo } from "@/lib/api";

export default async function ServicesPage() {
  const showrooms = await getShowrooms();
  const contactInfo = await getContactInfo();

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative w-full h-[100vh] overflow-hidden">
        <Image
          src="/images/hero-banner.png"
          alt="Barishidi Services"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
        <div className="absolute inset-0 flex flex-col items-start justify-end pb-16 md:pb-24 px-6 md:px-12 lg:px-20 text-left text-white">
          <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-normal tracking-normal mb-6">
            Dịch Vụ Khách Hàng
          </h1>
          <p className="max-w-2xl leading-relaxed text-white/90 text-[15px] md:text-base">
            Trải nghiệm mua sắm đẳng cấp cùng Barishidi Paris với các dịch vụ chăm sóc khách hàng độc quyền. 
            Từ bảo dưỡng sản phẩm đến tư vấn phong cách cá nhân, chúng tôi cam kết mang đến sự hoàn hảo trong từng chi tiết.
          </p>
        </div>
      </div>

      <MapSection showrooms={showrooms} />
      
      <DirectContactSection contactInfo={contactInfo} />
    </main>
  );
}

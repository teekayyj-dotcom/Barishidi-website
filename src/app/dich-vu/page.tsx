import Image from "next/image";
import { GetInTouchSection } from "@/components/services/GetInTouchSection";

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative w-full h-[60vh] min-h-[500px] flex items-center justify-center pt-20">
        <Image
          src="/images/hero-banner.png"
          alt="Barishidi Services"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 text-center text-white px-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif tracking-wide mb-6">
            Dịch Vụ Khách Hàng
          </h1>
          <p className="max-w-2xl mx-auto leading-relaxed text-white/90 text-[15px] md:text-base">
            Trải nghiệm mua sắm đẳng cấp cùng Barishidi Paris với các dịch vụ chăm sóc khách hàng độc quyền. 
            Từ bảo dưỡng sản phẩm đến tư vấn phong cách cá nhân, chúng tôi cam kết mang đến sự hoàn hảo trong từng chi tiết.
          </p>
        </div>
      </div>

      <GetInTouchSection />
    </main>
  );
}

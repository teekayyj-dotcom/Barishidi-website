import { ServicesSection } from "@/components/home/ServicesSection";
import { CareRepairSection } from "@/components/home/CareRepairSection";
import Image from "next/image";

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-background pb-20 pt-10">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20 mb-16 text-center mt-12 md:mt-20">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-primary tracking-wide mb-6">
          Dịch Vụ Khách Hàng
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Trải nghiệm mua sắm đẳng cấp cùng Barishidi Paris với các dịch vụ chăm sóc khách hàng độc quyền. 
          Từ bảo dưỡng sản phẩm đến tư vấn phong cách cá nhân, chúng tôi cam kết mang đến sự hoàn hảo trong từng chi tiết.
        </p>
      </div>

      <div className="relative w-full h-[50vh] min-h-[400px] mb-20">
        <Image
          src="/images/hero-banner.png"
          alt="Barishidi Services"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      <ServicesSection />
      
      <div className="mt-20">
        <CareRepairSection />
      </div>
    </main>
  );
}

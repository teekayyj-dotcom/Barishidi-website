import Image from "next/image";
import Link from "next/link";
import { MapSection } from "@/components/services/MapSection";
import { DirectContactSection } from "@/components/services/DirectContactSection";
import { getShowrooms, getContactInfo, getPostsByCategorySlug } from "@/lib/api";

export default async function ServicesPage() {
  const showrooms = await getShowrooms();
  const contactInfo = await getContactInfo();
  
  // Lấy danh sách dịch vụ động từ WordPress (Chuyên mục: Dịch vụ)
  const services = await getPostsByCategorySlug('dich-vu');

  // Lấy ảnh thumbnail dịch vụ do admin thiết lập trong WordPress làm banner chính
  const heroImage = services.find(s => s.image && !s.image.includes('unsplash'))?.image 
    || services[0]?.image 
    || "/images/hero-banner.png";

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative w-full h-[100vh] overflow-hidden">
        <Image
          src={heroImage}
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

      {/* Dynamic Services List */}
      {services.length > 0 && (
        <section id="cac-dich-vu-doc-quyen" className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20 py-20 lg:py-28 scroll-mt-[100px]">
          <div className="text-center mb-16">
            <h2 className="font-serif text-5xl md:text-6xl text-primary font-normal tracking-wide mb-6">
              Các dịch vụ độc quyền
            </h2>
            <div className="w-12 h-px bg-primary/30 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 lg:gap-16">
            {services.map((service) => (
              <Link key={service.id} href="/dich-vu#dat-lich-tu-van" className="group flex flex-col items-center text-center">
                <div className="relative w-full aspect-[4/3] mb-8 overflow-hidden bg-muted">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>
                <h3 className="text-4xl font-serif text-primary mb-4 group-hover:text-primary/70 transition-colors">
                  {service.title}
                </h3>
                <p className="text-[14px] leading-relaxed text-muted-foreground line-clamp-3 mb-8 px-2 md:px-4">
                  {service.excerpt}
                </p>
                <span className="mt-auto text-[11px] uppercase tracking-[0.15em] font-medium text-primary border-b border-primary/30 pb-1 group-hover:border-primary transition-colors">
                  Khám phá thêm
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <MapSection showrooms={showrooms} />
      
      <DirectContactSection contactInfo={contactInfo} />
    </main>
  );
}

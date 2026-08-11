import Link from "next/link";
import { PhoneIcon, MailIcon, MapPinIcon } from "@/components/common/icons";

interface ServiceCard {
  icon: React.ReactNode;
  title: string;
  description: string;
  href: string;
  linkText?: string;
}

interface ServicesSectionProps {
  services?: {
    title: string;
    description: string;
    href: string;
    linkText?: string;
  }[];
}

const SERVICES: ServiceCard[] = [
  {
    icon: <PhoneIcon className="w-6 h-6" />,
    title: "Chăm sóc & Bảo dưỡng",
    description:
      "Khám phá các dịch vụ bảo dưỡng độc quyền tại cửa hàng giúp duy trì và kéo dài vẻ đẹp cho những sản phẩm của bạn.",
    href: "/dich-vu",
    linkText: "Tìm hiểu thêm",
  },
  {
    icon: <MapPinIcon className="w-6 h-6" />,
    title: "Hệ thống Cửa hàng & Đặt lịch",
    description:
      "Trải nghiệm sự đẳng cấp của Barishidi trực tiếp tại không gian sang trọng. Đặt lịch tư vấn và đo dáng tại showroom gần nhất.",
    href: "/dich-vu#dat-lich-tu-van",
    linkText: "Đặt lịch & Ghé thăm",
  },
  {
    icon: <MailIcon className="w-6 h-6" />,
    title: "Khám phá Barishidi",
    description:
      "Biểu tượng của sự lịch lãm, đẳng cấp và kỹ nghệ thủ công tinh xảo. Tìm hiểu thêm về câu chuyện thương hiệu Barishidi Paris.",
    href: "/kham-pha",
    linkText: "Khám phá",
  },
];

export function ServicesSection({ services }: ServicesSectionProps) {
  // Use provided services or fallback to hardcoded SERVICES
  const displayServices = services && services.length > 0 
    ? services.map((s, idx) => ({
        ...s,
        icon: SERVICES[idx]?.icon || <PhoneIcon className="w-6 h-6" />, // Fallback to icon by index
        linkText: s.linkText || SERVICES[idx]?.linkText || "Tìm hiểu thêm"
      }))
    : SERVICES;

  return (
    <section id="services-section" className="berluti-section-spacing bg-[#171717] text-secondary-foreground">
      <div className="text-center mb-12 md:mb-16 px-6">
        <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl font-light tracking-[0.03em]">
          Dịch vụ Đặc quyền
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-secondary-foreground/20 mx-6 md:mx-12 lg:mx-20">
        {displayServices.map((service, index) => (
          <div
            key={index}
            className="bg-[#171717] flex flex-col items-center text-center px-8 py-12 md:py-16"
          >
            <div className="mb-6 text-white">{service.icon}</div>
            <h3 className="text-[12px] tracking-[0.15em] uppercase font-medium mb-4">
              {service.title}
            </h3>
            <p className="text-[13px] leading-[1.8] text-secondary-foreground/70 mb-8 max-w-xs">
              {service.description}
            </p>
            <Link href={service.href} className="berluti-link mt-auto text-accent hover:text-accent/80 border-accent/40">
              {service.linkText}
            </Link>
          </div>
        ))}
      </div>

      {/* Style Advisors CTA */}
      <div className="bg-white text-[#171717] py-20 md:py-28 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-serif text-2xl md:text-3xl lg:text-[34px] font-light tracking-[0.03em] mb-6 leading-tight">
            Gặp gỡ chuyên gia phong cách
          </h2>
          <p className="text-[14px] md:text-[15px] leading-[1.9] text-[#6F6A64] mb-10">
            Chúng tôi sẵn sàng hỗ trợ bạn với những gợi ý phối đồ và cảm hứng được cá nhân hóa riêng cho bạn. Đặt lịch hẹn tại cửa hàng hoặc qua cuộc gọi video để nhận tư vấn phong cách dựa trên sở thích và phong cách riêng của bạn.
          </p>
          <Link
            href="/dich-vu"
            className="inline-block bg-[#171717] text-white text-[12px] tracking-[0.15em] uppercase font-medium px-10 py-4 hover:bg-[#333] transition-colors duration-300"
          >
            Đặt lịch tư vấn
          </Link>
        </div>
      </div>
    </section>
  );
}

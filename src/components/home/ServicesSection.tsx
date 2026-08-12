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
    title: "Liên hệ chuyên gia tư vấn",
    description:
      "Liên hệ những chuyên gia sẵn sàng hỗ trợ với những gợi ý phối đồ chuẩn mực, được cá nhân hóa theo nhu cầu của mỗi khách hàng.",
    href: "/lien-he-truc-tiep",
    linkText: "TÌM HIỂU THÊM",
  },
  {
    icon: <MailIcon className="w-6 h-6" />,
    title: "Dịch vụ bảo dưỡng đồ da",
    description:
      "Dịch vụ bảo dưỡng giúp những món đồ da của khách hàng luôn được nâng tầm giá trị và trường tồn với thời gian.",
    href: "/dich-vu",
    linkText: "TÌM HIỂU THÊM",
  },
  {
    icon: <MapPinIcon className="w-6 h-6" />,
    title: "Hệ thống showroom",
    description:
      "Trải nghiệm sự đẳng cấp của Barishidi Paris trực tiếp tại không gian sang trọng. Đặt lịch tư vấn và đo dáng tại showroom gần nhất",
    href: "/dich-vu#dat-lich-tu-van",
    linkText: "ĐẶT LỊCH & GHÉ THĂM",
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
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light tracking-[0.03em]">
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

    </section>
  );
}

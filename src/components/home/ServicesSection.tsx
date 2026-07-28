import Link from "next/link";
import { PhoneIcon, MailIcon, MapPinIcon } from "@/components/common/icons";

interface ServiceCard {
  icon: React.ReactNode;
  title: string;
  description: string;
  href: string;
  linkText: string;
}

const SERVICES: ServiceCard[] = [
  {
    icon: <PhoneIcon className="w-6 h-6" />,
    title: "Service",
    description:
      "Discover our care and repair services in stores to extend the beauty of your pieces.",
    href: "#",
    linkText: "Learn more",
  },
  {
    icon: <MapPinIcon className="w-6 h-6" />,
    title: "Find a Store",
    description:
      "Berluti excellence at your fingertips: let us guide you to your nearest Berluti store.",
    href: "#",
    linkText: "Find a store",
  },
  {
    icon: <MailIcon className="w-6 h-6" />,
    title: "Discover Berluti",
    description:
      "A Maison of remarkable renown, savoir-faire, and allure. Learn more about Berluti – showcasing masculine elegance since 1895.",
    href: "#",
    linkText: "Discover",
  },
];

export function ServicesSection() {
  return (
    <section id="services-section" className="berluti-section-spacing bg-[#171717] text-secondary-foreground">
      <div className="text-center mb-12 md:mb-16 px-6">
        <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl font-light tracking-[0.03em]">
          Barishidi at your Service
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-secondary-foreground/20 mx-6 md:mx-12 lg:mx-20">
        {SERVICES.map((service) => (
          <div
            key={service.title}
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

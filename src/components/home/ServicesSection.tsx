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
    <section id="services-section" className="berluti-section-spacing bg-[#1A1A1A] text-secondary-foreground">
      <div className="text-center mb-12 md:mb-16 px-6">
        <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl font-light tracking-[0.03em]">
          Barishidi at your Service
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-secondary-foreground/20 mx-6 md:mx-12 lg:mx-20">
        {SERVICES.map((service) => (
          <div
            key={service.title}
            className="bg-[#1A1A1A] flex flex-col items-center text-center px-8 py-12 md:py-16"
          >
            <div className="mb-6 text-accent">{service.icon}</div>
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

"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  PhoneIcon,
  MailIcon,
  MapPinIcon,
  ChevronDownIcon,
  InstagramIcon,
  FacebookIcon,
  YoutubeIcon,
  LinkedInIcon,
} from "@/components/common/icons";

interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Customer Service",
    links: [
      { label: "Payment", href: "#" },
      { label: "Shipping", href: "#" },
      { label: "Returns", href: "#" },
      { label: "Cookie Settings", href: "#" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Personalized Experiences", href: "#" },
      { label: "Bespoke Berluti", href: "#" },
      { label: "Care & Repair", href: "#" },
    ],
  },
  {
    title: "Discover",
    links: [
      { label: "Echoes from the Maison", href: "#" },
      { label: "Creators of Beauty", href: "#" },
      { label: "Exceptional Savoir-faire", href: "#" },
      { label: "The Human Story at the Heart of Berluti", href: "#" },
    ],
  },
];

export function Footer() {
  const [expandedColumn, setExpandedColumn] = useState<number | null>(null);

  return (
    <footer id="footercontent" className="bg-[#171717] text-[#fffaf2] border-t border-[#333]">
      {/* Contact Row */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 py-8 px-6 border-b border-[#333]">
        <Link
          href="tel:+442039012683"
          className="flex items-center gap-2 text-[12px] tracking-[0.1em] uppercase hover:opacity-60 transition-opacity text-[#fffaf2]"
        >
          <PhoneIcon className="w-4 h-4" />
          Call +44 20 3901 2683
        </Link>
        <Link
          href="#"
          className="flex items-center gap-2 text-[12px] tracking-[0.1em] uppercase hover:opacity-60 transition-opacity text-[#fffaf2]"
        >
          <MailIcon className="w-4 h-4" />
          Email Us
        </Link>
        <Link
          href="#"
          className="flex items-center gap-2 text-[12px] tracking-[0.1em] uppercase hover:opacity-60 transition-opacity text-[#fffaf2]"
        >
          <MapPinIcon className="w-4 h-4" />
          Find a store
        </Link>
      </div>

      {/* Footer Columns */}
      <div className="px-6 md:px-12 lg:px-20 py-10 md:py-14">
        {/* Desktop */}
        <div className="hidden md:grid md:grid-cols-3 gap-12">
          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title}>
              <h4 className="text-[11px] tracking-[0.15em] uppercase font-medium mb-6 text-[#fffaf2]">
                {column.title}
              </h4>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[12px] tracking-[0.05em] text-[#a3a3a3] hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Mobile — Accordion */}
        <div className="md:hidden space-y-0">
          {FOOTER_COLUMNS.map((column, index) => (
            <div key={column.title} className="border-b border-[#333]">
              <button
                onClick={() =>
                  setExpandedColumn(expandedColumn === index ? null : index)
                }
                className="flex items-center justify-between w-full py-4 text-[#fffaf2]"
              >
                <span className="text-[11px] tracking-[0.15em] uppercase font-medium">
                  {column.title}
                </span>
                <ChevronDownIcon
                  className={cn(
                    "w-4 h-4 transition-transform duration-300",
                    expandedColumn === index && "rotate-180"
                  )}
                />
              </button>
              <ul
                className={cn(
                  "overflow-hidden transition-all duration-400",
                  expandedColumn === index
                    ? "max-h-[300px] opacity-100 pb-4"
                    : "max-h-0 opacity-0"
                )}
              >
                {column.links.map((link) => (
                  <li key={link.label} className="py-1.5">
                    <Link
                      href={link.href}
                      className="text-[12px] tracking-[0.05em] text-[#a3a3a3] hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Social Icons */}
      <div className="flex items-center justify-center gap-6 py-8 border-t border-[#333]">
        <Link
          href="#"
          aria-label="Instagram"
          className="hover:opacity-60 transition-opacity text-[#fffaf2]"
        >
          <InstagramIcon className="w-5 h-5" />
        </Link>
        <Link
          href="#"
          aria-label="Facebook"
          className="hover:opacity-60 transition-opacity text-[#fffaf2]"
        >
          <FacebookIcon className="w-5 h-5" />
        </Link>
        <Link
          href="#"
          aria-label="YouTube"
          className="hover:opacity-60 transition-opacity text-[#fffaf2]"
        >
          <YoutubeIcon className="w-5 h-5" />
        </Link>
        <Link
          href="#"
          aria-label="LinkedIn"
          className="hover:opacity-60 transition-opacity text-[#fffaf2]"
        >
          <LinkedInIcon className="w-5 h-5" />
        </Link>
      </div>

      {/* Bottom Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between px-6 md:px-12 lg:px-20 py-6 border-t border-[#333] text-[10px] tracking-[0.08em] text-[#a3a3a3]">
        <div className="flex flex-wrap items-center justify-center gap-4 mb-4 md:mb-0">
          <Link href="#" className="hover:text-white transition-colors">
            Legal & Privacy
          </Link>
          <span className="hidden md:inline">|</span>
          <Link href="#" className="hover:text-white transition-colors">
            Full Sitemap
          </Link>
        </div>
        <p>© {new Date().getFullYear()} Barishidi Paris. All rights reserved.</p>
      </div>
    </footer>
  );
}

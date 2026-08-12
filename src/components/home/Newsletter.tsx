"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/common/icons";

export function Newsletter() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Newsletter subscription logic would go here
    setEmail("");
  };

  return (
    <section
      id="newsletter-section"
      className="bg-[#1a1a1a] text-white berluti-section-spacing"
    >
      <div className="max-w-2xl mx-auto text-center px-6">
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light tracking-[0.03em] mb-4">
          Barishidi News
        </h2>
        <p className="text-[13px] md:text-[14px] leading-[1.8] text-white/70 mb-10 max-w-lg mx-auto">
          Let&apos;s keep in touch. Be the first to discover Barishidi&apos;s
          exclusive collections, our new products and hear about our private
          events.
        </p>

        {/* Email Form */}
        <form onSubmit={handleSubmit} className="relative max-w-md mx-auto mb-6">
          <input
            type="email"
            id="newsletter-email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email address"
            required
            className="w-full bg-transparent border-b border-white/30 focus:border-white pb-3 pt-1 text-[14px] tracking-[0.05em] outline-none placeholder:text-white/40 transition-colors pr-10"
          />
          <button
            type="submit"
            id="newsletter-submit"
            className="absolute right-0 bottom-3 hover:opacity-60 transition-opacity"
            aria-label="Subscribe to newsletter"
          >
            <ArrowRightIcon className="w-5 h-5" />
          </button>
        </form>

        <p className="text-[11px] text-white/40 tracking-[0.05em]">
          By subscribing, you agree to our{" "}
          <Link
            href="#"
            className="underline underline-offset-2 hover:text-white/60 transition-colors"
          >
            privacy policy
          </Link>
        </p>
      </div>
    </section>
  );
}

"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger);
}

interface HomeVideoProps {
  videoUrl: string | null;
}

export function HomeVideo({ videoUrl }: HomeVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasError, setHasError] = useState(false);

  useGSAP(
    () => {
      if (!videoUrl || hasError || !containerRef.current) return;
      gsap.fromTo(
        containerRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
          },
        }
      );
    },
    { scope: containerRef, dependencies: [videoUrl, hasError] }
  );

  if (!videoUrl || hasError) return null;

  return (
    <section ref={containerRef} className="w-full relative bg-[var(--barishidi-header-bg)]">
      <div className="w-full h-[100vh] relative overflow-hidden">
        <video
          ref={videoRef}
          src={videoUrl}
          autoPlay
          muted
          loop
          playsInline
          onError={() => setHasError(true)}
          className="w-full h-full object-cover"
        />
        {/* Subtle dark overlay for better contrast if needed */}
        <div className="absolute inset-0 bg-black/10 pointer-events-none" />
      </div>
    </section>
  );
}

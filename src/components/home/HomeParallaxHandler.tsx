"use client";

import { useEffect } from "react";

export function HomeParallaxHandler() {
  useEffect(() => {
    let isAnimating = false;
    let touchStartY = 0;

    const handleWheel = (e: WheelEvent) => {
      if (isAnimating) {
        e.preventDefault();
        return;
      }

      // At top, scroll down
      if (window.scrollY < 10 && e.deltaY > 5) {
        e.preventDefault();
        snapTo(window.innerHeight);
      }
      // At CollectionSlider, scroll up
      else if (window.scrollY >= window.innerHeight - 5 && window.scrollY <= window.innerHeight + 5 && e.deltaY < -5) {
        e.preventDefault();
        snapTo(0);
      }
    };

    const snapTo = (targetY: number) => {
      isAnimating = true;
      if (typeof window !== 'undefined' && (window as any).lenis) {
        (window as any).lenis.scrollTo(targetY, { duration: 1.2, lock: true });
      } else {
        window.scrollTo({ top: targetY, behavior: "smooth" });
      }
      setTimeout(() => {
        isAnimating = false;
      }, 1200);
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (isAnimating) {
        e.preventDefault();
        return;
      }

      const deltaY = touchStartY - e.touches[0].clientY;
      
      // At top, scroll down
      if (window.scrollY < 10 && deltaY > 10) {
        e.preventDefault();
        snapTo(window.innerHeight);
      }
      // At CollectionSlider, scroll up
      else if (window.scrollY >= window.innerHeight - 5 && window.scrollY <= window.innerHeight + 5 && deltaY < -10) {
        e.preventDefault();
        snapTo(0);
      }
    };

    // Need non-passive to allow preventDefault
    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchstart", handleTouchStart, { passive: false });
    window.addEventListener("touchmove", handleTouchMove, { passive: false });

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
    };
  }, []);

  return null;
}

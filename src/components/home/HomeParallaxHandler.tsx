"use client";

import { useEffect } from "react";

export function HomeParallaxHandler() {
  useEffect(() => {
    let isAnimating = false;
    let touchStartY = 0;

    const handleScrollIntent = (direction: 1 | -1) => {
      if (isAnimating) return;
      if (direction === 1 && window.scrollY < 50) {
        // Scrolling down from top - immediately jump to next section
        isAnimating = true;
        window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
        
        // Prevent multiple triggers while smooth scrolling
        setTimeout(() => { 
          isAnimating = false; 
        }, 1200);
      }
    };

    const handleWheel = (e: WheelEvent) => {
      if (window.scrollY < 50 && e.deltaY > 5) {
        handleScrollIntent(1);
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (window.scrollY < 50) {
        const deltaY = touchStartY - e.touches[0].clientY;
        if (deltaY > 10) {
          handleScrollIntent(1);
        }
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
    };
  }, []);

  return null;
}

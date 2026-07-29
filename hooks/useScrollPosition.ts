"use client";

import { useEffect, useState } from "react";

/**
 * Returns true once the page has been scrolled further than `threshold` pixels.
 * Used to show/hide the "back to top" button.
 */
export function usePastScrollThreshold(threshold = 480) {
  const [isPast, setIsPast] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsPast(window.scrollY > threshold);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [threshold]);

  return isPast;
}

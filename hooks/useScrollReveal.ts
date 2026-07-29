"use client";

import { useEffect, useRef, useState } from "react";

interface UseScrollRevealOptions {
  /** Fraction of the element that must be visible before it reveals. */
  threshold?: number;
  /** Shift the viewport box, e.g. "0px 0px -10% 0px" to trigger a bit earlier/later. */
  rootMargin?: string;
  /** Once revealed, keep it revealed even if the user scrolls back up. */
  once?: boolean;
}

/**
 * Tracks whether an element has entered the viewport so callers can
 * render it in an "off" state until it is scrolled into view, then
 * flip a class/style to animate it in.
 */
export function useScrollReveal<T extends HTMLElement>({
  threshold = 0.15,
  rootMargin = "0px 0px -10% 0px",
  once = true,
}: UseScrollRevealOptions = {}) {
  const ref = useRef<T | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // Respect users who don't want motion — just show content immediately.
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) observer.unobserve(node);
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);

  return { ref, isVisible };
}

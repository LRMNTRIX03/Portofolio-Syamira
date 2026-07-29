"use client";

import { useCallback, useEffect, useState } from "react";


export function useCarousel(length: number, options?: { keyboard?: boolean }) {
  const [index, setIndex] = useState(0);

  const next = useCallback(() => {
    setIndex((current) => (current + 1) % length);
  }, [length]);

  const prev = useCallback(() => {
    setIndex((current) => (current - 1 + length) % length);
  }, [length]);

  const goTo = useCallback(
    (target: number) => {
      setIndex(((target % length) + length) % length);
    },
    [length]
  );

  useEffect(() => {
    if (!options?.keyboard) return;

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") prev();
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [options?.keyboard, next, prev]);

  return { index, next, prev, goTo, setIndex };
}

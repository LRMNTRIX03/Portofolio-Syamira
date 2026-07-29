"use client";

import { usePastScrollThreshold } from "@/hooks/useScrollPosition";

export function BackToTopButton() {
  const visible = usePastScrollThreshold(480);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Kembali ke atas"
      className={`fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center border border-ink bg-paper text-ink shadow-sm transition-all duration-300 hover:bg-ink hover:text-paper sm:bottom-8 sm:right-8 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      ↑
    </button>
  );
}

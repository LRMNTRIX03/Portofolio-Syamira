"use client";

import { useEffect } from "react";
import Image from "next/image";
import { Project } from "@/types/portfolio";
import { useCarousel } from "@/hooks/useCarousel";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";

interface Props {
  project: Project;
  onClose: () => void;
  onNavigate: (direction: 1 | -1) => void;
}

export function ProjectModal({ project, onClose, onNavigate }: Props) {
  const { index, next, prev, goTo, setIndex } = useCarousel(project.images.length, {
    keyboard: true,
  });

  useLockBodyScroll(true);

  // Reset the carousel back to the first image whenever the project changes.
  useEffect(() => {
    setIndex(0);
  }, [project.id, setIndex]);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  const image = project.images[index];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.look} — ${project.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90 p-4 backdrop-blur-sm sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative flex w-full max-w-5xl flex-col overflow-hidden bg-paper lg:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup"
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center border border-hairline bg-paper/90 text-ink transition-colors hover:bg-ink hover:text-paper"
        >
          ✕
        </button>

        {/* Carousel */}
        <div className="relative aspect-[4/5] w-full bg-hairline lg:w-3/5">
          <Image
            key={image.src}
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="object-cover"
            priority
          />

          {project.images.length > 1 && (
            <>
              <button
                type="button"
                onClick={prev}
                aria-label="Foto sebelumnya"
                className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-paper/50 bg-ink/40 text-paper transition-colors hover:bg-ink/70"
              >
                ←
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Foto berikutnya"
                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-paper/50 bg-ink/40 text-paper transition-colors hover:bg-ink/70"
              >
                →
              </button>

              <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
                {project.images.map((img, i) => (
                  <button
                    key={img.src}
                    type="button"
                    aria-label={`Ke foto ${i + 1}`}
                    onClick={() => goTo(i)}
                    className={`h-1.5 w-6 transition-colors ${
                      i === index ? "bg-paper" : "bg-paper/40"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Details */}
        <div className="flex w-full flex-col justify-between gap-8 p-8 lg:w-2/5 lg:p-10">
          <div>
            <p className="text-xs tracking-[0.25em] text-stone">
              {project.look} · {project.season}
            </p>
            <h3 className="mt-3 font-display text-3xl text-ink">{project.title}</h3>
            <p className="mt-1 text-xs tracking-[0.15em] text-stone">{project.category}</p>
            <p className="mt-6 text-sm leading-relaxed text-graphite">{project.description}</p>

            <div className="mt-6 border-t border-hairline pt-4">
              <p className="text-xs tracking-[0.2em] text-stone">MATERIAL</p>
              <p className="mt-2 text-sm text-graphite">{project.materials}</p>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-hairline pt-6 text-sm tracking-[0.1em]">
            <button
              type="button"
              onClick={() => onNavigate(-1)}
              className="text-graphite transition-colors hover:text-ink"
            >
              ← Project sebelumnya
            </button>
            <button
              type="button"
              onClick={() => onNavigate(1)}
              className="text-graphite transition-colors hover:text-ink"
            >
              Project berikutnya →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

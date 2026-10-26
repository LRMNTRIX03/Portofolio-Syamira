"use client";

import { useEffect, useRef } from "react";
import { Project } from "@/types/portfolio";
import { useCarousel } from "@/hooks/useCarousel";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { PdfPageViewer } from "./PdfPageViewer";

interface Props {
  project: Project;
  onClose: () => void;
  onNavigate: (direction: 1 | -1) => void;
}

export function ProjectModal({ project, onClose, onNavigate }: Props) {
  const { index, next, prev, goTo } = useCarousel(project.pdf.pages, { keyboard: true });
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useLockBodyScroll(true);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    return () => previouslyFocused?.focus();
  }, []);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  const pageNumber = index + 1;

  return (
    <div
      className="fixed inset-0 z-[60] overflow-y-auto bg-ink/85 p-0 backdrop-blur-sm sm:p-6"
      onClick={onClose}
      role="presentation"
    >
      <div className="mx-auto flex min-h-full max-w-[1500px] items-center justify-center">
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={`project-${project.id}-title`}
          className="relative flex w-full flex-col overflow-hidden bg-paper sm:border sm:border-paper/20 lg:max-h-[92vh]"
          onClick={(event) => event.stopPropagation()}
        >
          {/* Modal header */}
          <div className="flex shrink-0 items-center justify-between gap-4 border-b border-hairline bg-paper px-4 py-3 sm:px-6">
            <div className="flex min-w-0 items-center gap-3">
              <span className="font-display text-sm leading-none text-stone">{project.index}</span>
              <span aria-hidden="true" className="h-4 w-px bg-hairline" />
              <div className="min-w-0">
                <p className="truncate text-[9px] uppercase tracking-[0.18em] text-stone">
                  {project.tag} · {project.year}
                </p>
                <p
                  id={`project-${project.id}-title`}
                  className="truncate font-display text-base leading-tight text-ink sm:text-lg"
                >
                  {project.title}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <a
                href={project.pdf.file}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden h-9 items-center border border-hairline px-3 text-[9px] tracking-[0.16em] text-graphite transition-colors hover:border-ink hover:bg-ink hover:text-paper sm:inline-flex"
              >
                OPEN PDF ↗
              </a>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close project"
                className="flex h-9 w-9 items-center justify-center border border-hairline text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
              >
                ✕
              </button>
            </div>
          </div>

          <div className="grid lg:min-h-0 lg:flex-1 lg:grid-cols-[1.42fr_0.58fr]">
            {/* PDF slice viewer */}
            <div className="flex flex-col justify-center bg-[#0f0e0d] p-3 sm:p-5">
              <div className="relative w-full">
                <PdfPageViewer
                  file={project.pdf.file}
                  page={pageNumber}
                  pages={project.pdf.pages}
                  label={`${project.title} project PDF`}
                />

                {project.pdf.pages > 1 ? (
                  <>
                    <button
                      type="button"
                      onClick={prev}
                      aria-label="Previous PDF page"
                      className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-paper/40 bg-ink/50 text-paper backdrop-blur-sm transition-colors hover:bg-paper hover:text-ink"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      onClick={next}
                      aria-label="Next PDF page"
                      className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-paper/40 bg-ink/50 text-paper backdrop-blur-sm transition-colors hover:bg-paper hover:text-ink"
                    >
                      →
                    </button>
                  </>
                ) : null}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-1.5">
                  {Array.from({ length: project.pdf.pages }).map((_, pageIndex) => (
                    <button
                      key={pageIndex}
                      type="button"
                      onClick={() => goTo(pageIndex)}
                      aria-label={`Go to page ${pageIndex + 1}`}
                      aria-current={pageIndex === index ? "page" : undefined}
                      className={`h-1.5 transition-all ${
                        pageIndex === index ? "w-8 bg-paper" : "w-5 bg-paper/30 hover:bg-paper/60"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-[9px] tracking-[0.18em] text-paper/55">
                  PAGE {String(pageNumber).padStart(2, "0")} /{" "}
                  {String(project.pdf.pages).padStart(2, "0")} · PDF SLICE
                </p>
              </div>
            </div>

            {/* Case-study notes */}
            <div className="overflow-y-auto bg-paper p-6 sm:p-8">
              <p className="text-[9px] uppercase tracking-[0.2em] text-stone">
                {project.category} · {project.tag}
              </p>
              <h2 className="mt-3 font-display text-4xl leading-[0.95] tracking-tight text-ink">
                {project.title}
              </h2>
              <p className="mt-2 text-sm italic text-stone">{project.subtitle}</p>
              <p className="mt-6 text-sm leading-7 text-graphite">{project.description}</p>

              <dl className="mt-7 grid grid-cols-2 gap-4 border-y border-hairline py-5">
                <div>
                  <dt className="text-[9px] uppercase tracking-[0.18em] text-stone">Role</dt>
                  <dd className="mt-2 text-xs leading-relaxed text-graphite">{project.role}</dd>
                </div>
                <div>
                  <dt className="text-[9px] uppercase tracking-[0.18em] text-stone">Year</dt>
                  <dd className="mt-2 text-xs leading-relaxed text-graphite">{project.year}</dd>
                </div>
              </dl>

              <div className="mt-6">
                <p className="text-[9px] uppercase tracking-[0.18em] text-stone">Materials</p>
                <p className="mt-2 text-sm leading-6 text-graphite">{project.materials}</p>
              </div>

              <div className="mt-7">
                <p className="text-[9px] uppercase tracking-[0.18em] text-stone">Highlights</p>
                <ol className="mt-3 space-y-3">
                  {project.highlights.map((highlight, highlightIndex) => (
                    <li key={highlight} className="grid grid-cols-[1.4rem_1fr] gap-2">
                      <span className="pt-0.5 text-[9px] tracking-[0.12em] text-stone">
                        {String(highlightIndex + 1).padStart(2, "0")}
                      </span>
                      <span className="text-sm leading-6 text-graphite">{highlight}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-7">
                <p className="text-[9px] uppercase tracking-[0.18em] text-stone">Tools &amp; skills</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="border border-hairline px-2.5 py-1 text-[9px] tracking-[0.1em] text-graphite"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <p className="mt-7 border-t border-hairline pt-4 text-[9px] uppercase leading-relaxed tracking-[0.14em] text-stone">
                Source pages in master deck: {project.pdf.sourcePages.join(" · ")} / 32
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                <a
                  href={project.pdf.file}
                  download
                  className="inline-flex h-10 items-center gap-2 border border-ink px-3 text-[9px] tracking-[0.16em] text-ink transition-colors hover:bg-ink hover:text-paper"
                >
                  DOWNLOAD SLICE ↓
                </a>
                <a
                  href={project.pdf.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 px-2 text-[9px] tracking-[0.16em] text-graphite underline decoration-hairline underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
                >
                  OPEN PDF ↗
                </a>
              </div>

              <div className="mt-8 flex items-center justify-between gap-4 border-t border-hairline pt-5">
                <button
                  type="button"
                  onClick={() => onNavigate(-1)}
                  className="group inline-flex items-center gap-2 text-[9px] tracking-[0.16em] text-graphite transition-colors hover:text-ink"
                >
                  <span aria-hidden="true" className="transition-transform group-hover:-translate-x-1">
                    ←
                  </span>
                  PREVIOUS
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate(1)}
                  className="group inline-flex items-center gap-2 text-[9px] tracking-[0.16em] text-graphite transition-colors hover:text-ink"
                >
                  NEXT
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

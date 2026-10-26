"use client";

import Image from "next/image";
import { Project } from "@/types/portfolio";

interface Props {
  project: Project;
  onOpen: (id: string) => void;
  featured?: boolean;
}

export function ProjectCard({ project, onOpen, featured = false }: Props) {
  return (
    <button
      type="button"
      onClick={() => onOpen(project.id)}
      className="group flex h-full flex-col text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
      aria-haspopup="dialog"
      aria-label={`Open ${project.title} case study`}
    >
      <div
        className={`relative w-full overflow-hidden bg-stone/20 ${
          featured ? "aspect-[16/11] sm:aspect-[16/10]" : "aspect-[4/3]"
        }`}
      >
        <Image
          src={project.pdf.cover}
          alt={project.coverAlt}
          fill
          sizes={
            featured
              ? "(min-width: 1024px) 66vw, 100vw"
              : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          }
          className="mono-reveal object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/5 to-transparent" />

        <div className="absolute left-4 top-4 flex items-center gap-2 text-paper">
          <span className="border border-paper/35 bg-ink/10 px-2 py-1 text-[9px] tracking-[0.18em] backdrop-blur-sm">
            {project.index}
          </span>
          <span className="text-[9px] tracking-[0.18em] text-paper/80">{project.year}</span>
        </div>

        <span className="absolute right-4 top-4 border border-paper/25 bg-ink/10 px-2 py-1 text-[8px] tracking-[0.16em] text-paper/85 backdrop-blur-sm">
          PDF · {String(project.pdf.pages).padStart(2, "0")}P
        </span>

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 text-paper">
          <span className="text-[9px] uppercase tracking-[0.2em] text-paper/85">{project.tag}</span>
          <span className="translate-y-2 text-[9px] tracking-[0.18em] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
            OPEN CASE STUDY ↗
          </span>
        </div>
      </div>

      <div className="border-b border-hairline pb-1 pt-4">
        <div className="flex items-baseline justify-between gap-4">
          <h3
            className={`font-display leading-[1.05] text-ink ${
              featured ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"
            }`}
          >
            {project.title}
          </h3>
          <span className="shrink-0 text-[9px] uppercase tracking-[0.15em] text-stone">
            {project.category}
          </span>
        </div>
        <p className="mt-1 text-xs italic text-stone">{project.subtitle}</p>

        {featured ? (
          <>
            <p className="mt-4 max-w-xl text-sm leading-7 text-graphite">{project.description}</p>
            <p className="mt-4 text-[9px] uppercase tracking-[0.18em] text-stone">{project.role}</p>
          </>
        ) : null}
      </div>
    </button>
  );
}

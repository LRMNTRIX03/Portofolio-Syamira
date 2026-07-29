"use client";

import Image from "next/image";
import { Project } from "@/types/portfolio";

interface Props {
  project: Project;
  onOpen: (id: string) => void;
  featured?: boolean;
}

export function ProjectCard({ project, onOpen, featured = false }: Props) {
  const cover = project.images[0];

  return (
    <button
      type="button"
      onClick={() => onOpen(project.id)}
      className={`group relative flex flex-col overflow-hidden text-left ${
        featured ? "sm:col-span-2 sm:row-span-2" : ""
      }`}
      aria-haspopup="dialog"
    >
      <div className={`relative w-full overflow-hidden bg-hairline ${featured ? "aspect-[4/5] sm:aspect-[16/13]" : "aspect-[4/5]"}`}>
        <Image
          src={cover.src}
          alt={cover.alt}
          fill
          sizes="(min-width: 1024px) 33vw, 50vw"
          className="mono-reveal object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-ink/70 via-ink/0 to-transparent p-4 text-paper opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <span className="text-xs tracking-[0.2em]">{project.season}</span>
          <span className="text-xs tracking-[0.2em]">Lihat detail →</span>
        </div>
      </div>

      <div className="flex items-baseline justify-between border-t border-hairline pt-3">
        <div>
          <p className="text-xs tracking-[0.2em] text-stone">{project.look}</p>
          <h3 className="font-display text-lg text-ink">{project.title}</h3>
        </div>
        <span className="text-xs tracking-[0.15em] text-stone">{project.category}</span>
      </div>
    </button>
  );
}

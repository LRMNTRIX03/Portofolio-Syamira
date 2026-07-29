"use client";

import { useState } from "react";
import { Project } from "@/types/portfolio";
import { Reveal } from "./Reveal";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";

export function ProjectsCatalog({ projects }: { projects: Project[] }) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const activeIndex = projects.findIndex((p) => p.id === activeId);
  const activeProject = activeIndex >= 0 ? projects[activeIndex] : null;

  const goToProject = (id: string) => setActiveId(id);
  const closeModal = () => setActiveId(null);
  const showAdjacent = (direction: 1 | -1) => {
    if (activeIndex < 0) return;
    const next = (activeIndex + direction + projects.length) % projects.length;
    setActiveId(projects[next].id);
  };

  return (
    <section id="projects" className="border-t border-hairline px-6 py-24 sm:px-12 lg:px-16">
      <Reveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs tracking-[0.3em] text-stone">KATALOG</p>
          <h2 className="mt-3 font-display text-4xl tracking-tight text-ink sm:text-5xl">
            Koleksi &amp; Project
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-graphite">
          Enam koleksi, disusun dari monokrom ke pertanyaan tentang bentuk. Klik satu look untuk
          membuka galerinya.
        </p>
      </Reveal>

      <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-14">
        {projects.map((project, i) => (
          <Reveal key={project.id} delay={(i % 3) * 90}>
            <ProjectCard project={project} onOpen={goToProject} featured={i === 0} />
          </Reveal>
        ))}
      </div>

      {activeProject && (
        <ProjectModal project={activeProject} onClose={closeModal} onNavigate={showAdjacent} />
      )}
    </section>
  );
}

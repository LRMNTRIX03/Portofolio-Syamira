"use client";

import { useState } from "react";
import { Profile, Project } from "@/types/portfolio";
import { projectFilters } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";

type ProjectFilter = (typeof projectFilters)[number];

interface Props {
  projects: Project[];
  profile: Profile;
}

export function ProjectsCatalog({ projects, profile }: Props) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("All");
  const [activeId, setActiveId] = useState<string | null>(null);

  const visibleProjects =
    activeFilter === "All" ? projects : projects.filter((project) => project.category === activeFilter);

  const activeIndex = visibleProjects.findIndex((project) => project.id === activeId);
  const activeProject = activeIndex >= 0 ? visibleProjects[activeIndex] : null;

  const selectFilter = (filter: ProjectFilter) => {
    setActiveFilter(filter);
    setActiveId(null);
  };

  const showAdjacent = (direction: 1 | -1) => {
    if (activeIndex < 0 || visibleProjects.length === 0) return;
    const next = (activeIndex + direction + visibleProjects.length) % visibleProjects.length;
    setActiveId(visibleProjects[next].id);
  };

  return (
    <section
      id="projects"
      className="scroll-mt-24 border-b border-hairline px-6 py-24 sm:px-12 lg:px-16 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px]">
        <Reveal className="grid gap-8 lg:grid-cols-[1fr_0.62fr] lg:items-end">
          <div>
            <p className="text-[10px] tracking-[0.32em] text-stone">05 / SELECTED WORK</p>
            <h2 className="mt-5 font-display text-4xl leading-[1.02] tracking-tight text-ink sm:text-5xl">
              Selected
              <br />
              <span className="italic text-graphite">work.</span>
            </h2>
          </div>
          <div>
            <p className="max-w-md text-sm leading-7 text-graphite">
              Nine projects, sliced from the 2026/27 portfolio deck. Open any case study to read the
              concept, process, and the exact PDF pages behind it.
            </p>
            <div className="mt-5 flex items-center justify-between gap-4 border-t border-hairline pt-3">
              <span className="text-[9px] uppercase tracking-[0.18em] text-stone">
                {String(projects.length).padStart(2, "0")} case studies
              </span>
              <span className="inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] text-stone">
                <span className="h-1 w-1 rounded-full bg-ink" />
                PDF slices included
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal
          className="mt-10 flex flex-col gap-4 border-y border-hairline py-3 sm:flex-row sm:items-center sm:justify-between"
          delay={80}
        >
          <div className="flex flex-wrap gap-1" role="group" aria-label="Filter projects by category">
            {projectFilters.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => selectFilter(filter)}
                  aria-pressed={isActive}
                  className={`px-3 py-2 text-[9px] uppercase tracking-[0.16em] transition-colors ${
                    isActive
                      ? "bg-ink text-paper"
                      : "text-graphite hover:bg-hairline/50 hover:text-ink"
                  }`}
                >
                  {filter === "All" ? "All work" : filter}
                </button>
              );
            })}
          </div>
          <p className="text-[9px] uppercase tracking-[0.16em] text-stone sm:text-right">
            Showing {String(visibleProjects.length).padStart(2, "0")} /{" "}
            {String(projects.length).padStart(2, "0")}
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-7 lg:gap-y-16">
          {visibleProjects.map((project, index) => {
            const isFeatured = activeFilter === "All" && index === 0;
            return (
              <Reveal
                key={project.id}
                delay={(index % 3) * 90}
                className={isFeatured ? "h-full sm:col-span-2 lg:col-span-2 lg:row-span-2" : "h-full"}
              >
                <ProjectCard project={project} onOpen={setActiveId} featured={isFeatured} />
              </Reveal>
            );
          })}
        </div>

        <Reveal
          className="mt-16 flex flex-col gap-6 bg-ink p-6 text-paper sm:flex-row sm:items-center sm:justify-between sm:p-8"
          delay={100}
        >
          <div>
            <p className="text-[9px] uppercase tracking-[0.24em] text-paper/50">MASTER PORTFOLIO</p>
            <h3 className="mt-2 font-display text-2xl leading-tight sm:text-3xl">
              Prefer the full 32-page deck?
            </h3>
            <p className="mt-2 max-w-xl text-sm leading-6 text-paper/65">
              Browse every collection, technical pack, certificate, and editorial page in the
              original portfolio PDF.
            </p>
          </div>
          <a
            href={profile.portfolioHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex h-12 shrink-0 items-center justify-center gap-3 border border-paper/30 px-5 text-[10px] tracking-[0.18em] transition-colors hover:bg-paper hover:text-ink"
          >
            OPEN FULL PDF
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
              ↗
            </span>
          </a>
        </Reveal>
      </div>

      {activeProject && (
        <ProjectModal
          key={activeProject.id}
          project={activeProject}
          onClose={() => setActiveId(null)}
          onNavigate={showAdjacent}
        />
      )}
    </section>
  );
}

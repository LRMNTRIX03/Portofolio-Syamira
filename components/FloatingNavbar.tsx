"use client";

import { useState } from "react";
import { Profile } from "@/types/portfolio";
import { useActiveSection } from "@/hooks/useActiveSection";
import { usePastScrollThreshold } from "@/hooks/useScrollPosition";

const LINKS = [
  { id: "hero", label: "Home" },
  { id: "education", label: "Experience & Education" },
  { id: "projects", label: "Projects Catalog" },
];

export function FloatingNavbar({ profile }: { profile: Profile }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const activeId = useActiveSection(LINKS.map((link) => link.id));
  const scrolled = usePastScrollThreshold(40);

  const handleNavigate = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div className="fixed inset-x-0 top-4 z-40 flex justify-center px-4 sm:top-6">
      <nav
        className={`w-full max-w-md rounded-md border border-hairline bg-paper/90 backdrop-blur transition-shadow duration-300 sm:max-w-xl ${
          scrolled ? "shadow-[0_4px_20px_-6px_rgba(19,18,16,0.18)]" : "shadow-none"
        }`}
        aria-label="Navigasi utama"
      >
        <div className="flex items-center justify-between gap-2 px-3 py-2 sm:px-4">
          <button
            type="button"
            onClick={() => handleNavigate("hero")}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink font-display text-sm text-ink"
            aria-label={`${profile.name} — ke beranda`}
          >
            SL
          </button>

          {/* Desktop / tablet: inline links */}
          <ul className="hidden items-center gap-1 sm:flex">
            {LINKS.map((link) => (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => handleNavigate(link.id)}
                  aria-current={activeId === link.id ? "true" : undefined}
                  className={`rounded-sm px-4 py-2 text-xs tracking-[0.15em] transition-colors ${
                    activeId === link.id
                      ? "bg-ink text-paper"
                      : "text-graphite hover:text-ink"
                  }`}
                >
                  {link.label.toUpperCase()}
                </button>
              </li>
            ))}
          </ul>

          <a
            href={profile.cvHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden shrink-0 items-center rounded-full bg-ink px-4 py-2 text-xs tracking-[0.15em] text-paper transition-colors hover:bg-graphite sm:inline-flex"
          >
            CV
          </a>

          {/* Mobile: hamburger toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label="Buka menu navigasi"
            className="flex h-9 w-9 shrink-0 flex-col items-center justify-center gap-1.5 rounded-full border border-hairline sm:hidden"
          >
            <span
              className={`h-px w-4 bg-ink transition-transform duration-300 ${
                menuOpen ? "translate-y-[3px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-px w-4 bg-ink transition-transform duration-300 ${
                menuOpen ? "-translate-y-[3px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>

        {/* Mobile dropdown panel */}
        <div
          className={`overflow-hidden transition-all duration-300 sm:hidden ${
            menuOpen ? "max-h-64 border-t border-hairline" : "max-h-0"
          }`}
        >
          <ul className="flex flex-col px-3 py-2">
            {LINKS.map((link) => (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => handleNavigate(link.id)}
                  aria-current={activeId === link.id ? "true" : undefined}
                  className={`w-full rounded-full px-4 py-2 text-left text-xs tracking-[0.15em] transition-colors ${
                    activeId === link.id
                      ? "bg-ink text-paper"
                      : "text-graphite hover:text-ink"
                  }`}
                >
                  {link.label.toUpperCase()}
                </button>
              </li>
            ))}
            <li className="pt-1">
              <a
                href={profile.cvHref}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full rounded-full bg-ink px-4 py-2 text-center text-xs tracking-[0.15em] text-paper"
              >
                SEE CV
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </div>
  );
}

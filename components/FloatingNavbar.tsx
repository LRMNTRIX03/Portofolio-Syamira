"use client";

import { useState } from "react";
import { Profile } from "@/types/portfolio";
import { useActiveSection } from "@/hooks/useActiveSection";
import { usePastScrollThreshold } from "@/hooks/useScrollPosition";

const LINKS = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "resume", label: "Résumé" },
  { id: "projects", label: "Work" },
  { id: "contact", label: "Contact" },
];

const SECTION_IDS = LINKS.map((link) => link.id);

export function FloatingNavbar({ profile }: { profile: Profile }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const activeId = useActiveSection(SECTION_IDS);
  const scrolled = usePastScrollThreshold(40);

  const handleNavigate = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div className="fixed inset-x-0 top-4 z-40 flex justify-center px-4 sm:top-6">
      <nav
        className={`w-full max-w-2xl border bg-paper/90 backdrop-blur transition-shadow duration-300 ${
          scrolled ? "border-hairline shadow-[0_8px_30px_-12px_rgba(19,18,16,0.22)]" : "border-hairline/70 shadow-none"
        }`}
        aria-label="Main navigation"
      >
        <div className="flex items-center justify-between gap-2 px-3 py-2 sm:px-4">
          <button
            type="button"
            onClick={() => handleNavigate("hero")}
            className="flex h-9 w-9 shrink-0 items-center justify-center border border-ink font-display text-sm text-ink transition-colors hover:bg-ink hover:text-paper"
            aria-label={`${profile.name} — back to top`}
          >
            SL
          </button>

          <ul className="hidden items-center gap-0.5 sm:flex">
            {LINKS.map((link) => (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => handleNavigate(link.id)}
                  aria-current={activeId === link.id ? "true" : undefined}
                  className={`px-3 py-2 text-[9px] uppercase tracking-[0.16em] transition-colors ${
                    activeId === link.id
                      ? "bg-ink text-paper"
                      : "text-graphite hover:bg-hairline/50 hover:text-ink"
                  }`}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          <a
            href={profile.cvHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-9 shrink-0 items-center border border-ink bg-ink px-3 text-[9px] tracking-[0.16em] text-paper transition-colors hover:bg-graphite sm:inline-flex"
          >
            CV ↗
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="flex h-9 w-9 shrink-0 flex-col items-center justify-center gap-1.5 border border-hairline sm:hidden"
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

        <div
          className={`overflow-hidden transition-all duration-300 sm:hidden ${
            menuOpen ? "max-h-80 border-t border-hairline" : "max-h-0"
          }`}
        >
          <ul className="flex flex-col px-3 py-2">
            {LINKS.map((link) => (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => handleNavigate(link.id)}
                  aria-current={activeId === link.id ? "true" : undefined}
                  className={`w-full px-4 py-2.5 text-left text-[10px] uppercase tracking-[0.16em] transition-colors ${
                    activeId === link.id
                      ? "bg-ink text-paper"
                      : "text-graphite hover:bg-hairline/50 hover:text-ink"
                  }`}
                >
                  {link.label}
                </button>
              </li>
            ))}
            <li className="pt-1">
              <a
                href={profile.cvHref}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-ink px-4 py-2.5 text-center text-[10px] tracking-[0.16em] text-paper"
              >
                DOWNLOAD CV ↗
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </div>
  );
}

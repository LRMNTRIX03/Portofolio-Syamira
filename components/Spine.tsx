const SECTIONS = [
  { id: "hero", label: "Profile" },
  { id: "about", label: "Capabilities" },
  { id: "resume", label: "Résumé" },
  { id: "projects", label: "Selected work" },
  { id: "recognition", label: "Recognition" },
  { id: "contact", label: "Contact" },
];

/**
 * A fixed vertical tab along the left edge, like the spine of a lookbook.
 * Desktop-only signature detail; stays quiet everywhere else on the page.
 */
export function Spine() {
  return (
    <aside className="fixed left-0 top-0 z-30 hidden h-full w-12 flex-col items-center justify-between border-r border-hairline py-8 lg:flex">
      <a
        href="#hero"
        className="font-display text-xs tracking-[0.35em] text-graphite transition-colors hover:text-ink"
        style={{ writingMode: "vertical-rl" }}
      >
        SYAMIRA LAYNA
      </a>

      <nav className="flex flex-col items-center gap-4" aria-label="Section shortcuts">
        {SECTIONS.map((section, index) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            aria-label={`${String(index + 1).padStart(2, "0")} — ${section.label}`}
            className="group flex flex-col items-center gap-1.5 text-stone transition-colors hover:text-ink"
          >
            <span className="h-4 w-px bg-hairline transition-colors group-hover:bg-ink" />
            <span
              className="text-[9px] tracking-[0.2em] text-stone transition-colors group-hover:text-ink"
              style={{ writingMode: "vertical-rl" }}
            >
              {String(index + 1).padStart(2, "0")}
            </span>
          </a>
        ))}
      </nav>

      <span
        className="text-[9px] tracking-[0.3em] text-stone"
        style={{ writingMode: "vertical-rl" }}
      >
        INDEX
      </span>
    </aside>
  );
}

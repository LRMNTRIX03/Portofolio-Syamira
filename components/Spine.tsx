const SECTIONS = [
  { id: "hero", label: "Profil" },
  { id: "education", label: "Riwayat" },
  { id: "projects", label: "Katalog" },
];

/**
 * A fixed vertical tab along the left edge, like the spine of a lookbook.
 * Desktop-only signature detail; stays quiet everywhere else on the page.
 */
export function Spine() {
  return (
    <aside
      className="fixed left-0 top-0 z-30 hidden h-full w-12 flex-col items-center justify-between border-r border-hairline py-8 lg:flex"
      aria-hidden="true"
    >
      <span
        className="font-display text-xs tracking-[0.35em] text-graphite"
        style={{ writingMode: "vertical-rl" }}
      >
        SYAMIRA LAYNA
      </span>

      <nav className="flex flex-col items-center gap-6">
        {SECTIONS.map((section, i) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className="group flex flex-col items-center gap-2 text-stone transition-colors hover:text-ink"
          >
            <span className="h-6 w-px bg-hairline transition-colors group-hover:bg-ink" />
            <span
              className="text-[10px] tracking-[0.2em] text-stone transition-colors group-hover:text-ink"
              style={{ writingMode: "vertical-rl" }}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
          </a>
        ))}
      </nav>

      <span
        className="text-[10px] tracking-[0.3em] text-stone"
        style={{ writingMode: "vertical-rl" }}
      >
        INDEX
      </span>
    </aside>
  );
}

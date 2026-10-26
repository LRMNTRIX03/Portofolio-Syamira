import { Profile } from "@/types/portfolio";

export function Footer({ profile }: { profile: Profile }) {
  return (
    <footer className="bg-ink px-6 py-10 text-paper/45 sm:px-12 lg:px-16">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-5 border-t border-paper/10 pt-6 text-[9px] tracking-[0.16em] sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {profile.tag_box.map((item) => (
            <a
              key={item.url}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-paper"
            >
              {item.name.toUpperCase()}
            </a>
          ))}
          <a href={`mailto:${profile.email}`} className="transition-colors hover:text-paper">
            EMAIL
          </a>
        </div>

        <p className="text-paper/30">JAKARTA · INDONESIA</p>
      </div>
    </footer>
  );
}

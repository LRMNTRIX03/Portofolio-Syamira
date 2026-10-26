import Image from "next/image";
import { Achievement, Profile } from "@/types/portfolio";
import { Reveal } from "./Reveal";

interface Props {
  profile: Profile;
  achievements: Achievement[];
}

export function Recognition({ profile, achievements }: Props) {
  return (
    <section
      id="recognition"
      className="scroll-mt-24 border-b border-hairline px-6 py-24 sm:px-12 lg:px-16 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-[1fr_0.92fr] lg:gap-20">
        <div>
          <Reveal>
            <p className="text-[10px] tracking-[0.32em] text-stone">04 / RECOGNITION</p>
            <h2 className="mt-5 font-display text-4xl leading-[1.02] tracking-tight text-ink sm:text-5xl">
              The work,
              <br />
              <span className="italic text-graphite">seen.</span>
            </h2>
            <p className="mt-6 max-w-lg text-sm leading-7 text-graphite">
              Runway presentations, fittings, and behind-the-scenes production — the moments where a
              collection meets its audience.
            </p>
          </Reveal>

          <div className="mt-10">
            {achievements.map((item, index) => (
              <Reveal
                key={item.id}
                delay={index * 70}
                className="group grid gap-4 border-t border-hairline py-6 sm:grid-cols-[4.5rem_1fr] sm:gap-6"
              >
                <div>
                  <p className="font-display text-2xl leading-none text-ink">{item.year}</p>
                  <p className="mt-1.5 text-[9px] tracking-[0.16em] text-stone">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-xl leading-tight text-ink transition-colors group-hover:text-graphite">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-stone">
                    {item.venue}
                  </p>
                  <p className="mt-3 max-w-lg text-sm leading-7 text-graphite">{item.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={180}>
            <a
              href={profile.portfolioHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8 inline-flex items-center gap-4 border border-ink px-5 py-3.5 text-[10px] tracking-[0.2em] text-ink transition-colors hover:bg-ink hover:text-paper"
            >
              OPEN THE 32-PAGE PORTFOLIO DECK
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                ↗
              </span>
            </a>
          </Reveal>
        </div>

        <Reveal delay={100} className="lg:sticky lg:top-28 lg:self-start">
          <figure>
            <div className="group relative aspect-[4/3] overflow-hidden border border-hairline bg-stone/20">
              <Image
                src="/assets/pdf/projects/covers/achievements.webp"
                alt="Syamira Layna portfolio achievements — IN2MF 2024, Swastamita 2025, and a fashion show in mall"
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover grayscale transition-[filter,transform] duration-700 group-hover:scale-[1.02] group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
              <p className="absolute bottom-4 left-4 right-4 text-[9px] tracking-[0.24em] text-paper">
                IN2MF 2024 · SWASTAMITA 2025 · FASHION SHOW IN MALL
              </p>
            </div>
            <figcaption className="flex items-center justify-between border-b border-hairline py-3 text-[9px] tracking-[0.18em] text-stone">
              <span>SELECTED MILESTONES</span>
              <span>2024 — 2025</span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

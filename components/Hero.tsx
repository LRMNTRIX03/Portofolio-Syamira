"use client";

import Image from "next/image";
import { IconType } from "react-icons";
import { FaBehance, FaInstagram, FaLinkedin } from "react-icons/fa";
import { Profile } from "@/types/portfolio";

const MARQUEE_WORDS = [
  "Fashion Design",
  "Styling",
  "Textile Craft",
  "Garment Development",
  "Creative Direction",
  "BNSP Certified",
];

const iconMap: Record<string, IconType> = {
  Instagram: FaInstagram,
  Linkedin: FaLinkedin,
  Behance: FaBehance,
};

export function Hero({ profile }: { profile: Profile }) {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <section
        id="hero"
        className="relative min-h-[100svh] scroll-mt-24 overflow-hidden border-b border-hairline"
      >
        <div className="mx-auto grid min-h-[100svh] max-w-[1800px] grid-cols-1 lg:grid-cols-[0.92fr_1.08fr]">
          {/* Portrait */}
          <div className="group relative order-2 min-h-[62svh] overflow-hidden border-t border-hairline bg-stone/20 lg:order-1 lg:min-h-full lg:border-r lg:border-t-0">
            <Image
              src={profile.portrait.src}
              alt={profile.portrait.alt}
              fill
              priority
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="object-cover object-[50%_42%] grayscale contrast-[1.04] transition-transform duration-[1.4s] ease-out group-hover:scale-[1.015]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/0 to-paper/10" />
            <div className="pointer-events-none absolute inset-4 border border-paper/25 sm:inset-6" />

            <div className="absolute left-8 top-8 flex items-center gap-3 text-paper sm:left-10 sm:top-10">
              <span className="h-px w-8 bg-paper/60" />
              <span className="text-[10px] tracking-[0.3em]">PORTRAIT / 01</span>
            </div>

            <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between gap-6 text-paper sm:bottom-10 sm:left-10 sm:right-10">
              <div>
                <p className="text-[9px] tracking-[0.3em] text-paper/60">BASED IN</p>
                <p className="mt-1 text-xs tracking-[0.12em]">Jakarta, Indonesia</p>
              </div>
              <p className="text-right text-[9px] tracking-[0.3em] text-paper/60">
                PORTFOLIO
                <br />
                2026 / 27
              </p>
            </div>

            <p
              className="absolute right-1 top-1/2 hidden -translate-y-1/2 text-[9px] tracking-[0.35em] text-paper/55 lg:block"
              style={{ writingMode: "vertical-rl" }}
            >
              FASHION DESIGN · STYLING · CRAFT
            </p>
          </div>

          {/* Introduction */}
          <div className="order-1 flex flex-col justify-between px-6 pb-10 pt-28 sm:px-10 sm:pt-32 lg:order-2 lg:px-14 lg:pb-14 lg:pt-32 xl:px-20">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4">
                <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-graphite">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-ink motion-reduce:animate-none" />
                  {profile.availability}
                </span>
                <span className="text-[10px] tracking-[0.22em] text-stone">2026 / 27</span>
              </div>

              <h1 className="mt-9 font-display font-light leading-[0.82] tracking-[-0.045em] text-ink">
                <span className="block text-[clamp(3.2rem,7.6vw,7.4rem)]">{profile.firstName}</span>
                <span className="block text-[clamp(3.2rem,7.6vw,7.4rem)] italic text-graphite">
                  {profile.lastName}
                </span>
              </h1>

              <p className="mt-7 text-[10px] font-semibold uppercase tracking-[0.3em] text-stone">
                {profile.title}
              </p>

              <p className="mt-6 max-w-xl font-display text-2xl leading-[1.25] text-ink sm:text-[1.7rem]">
                “{profile.tagline}”
              </p>

              <p className="mt-5 max-w-lg text-sm leading-7 text-graphite">{profile.bio}</p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollTo("projects")}
                  className="group inline-flex h-12 items-center justify-center gap-4 bg-ink px-6 text-[10px] tracking-[0.2em] text-paper transition-colors hover:bg-graphite"
                >
                  VIEW SELECTED WORK
                  <span aria-hidden="true" className="transition-transform group-hover:translate-y-0.5">
                    ↓
                  </span>
                </button>

                <a
                  href={profile.cvHref}
                  download
                  className="group inline-flex h-12 items-center justify-center gap-3 border border-ink px-6 text-[10px] tracking-[0.2em] text-ink transition-colors hover:bg-ink hover:text-paper"
                >
                  DOWNLOAD CV
                  <span aria-hidden="true" className="transition-transform group-hover:translate-y-0.5">
                    ↓
                  </span>
                </a>

                <a
                  href={profile.portfolioHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2 px-2 text-[10px] tracking-[0.18em] text-graphite underline decoration-hairline underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
                >
                  FULL PORTFOLIO PDF
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            <div className="mt-12">
              <div className="flex items-center justify-between gap-4 border-t border-hairline pt-4">
                <p className="text-[9px] tracking-[0.28em] text-stone">GET IN TOUCH</p>
                <div className="flex items-center gap-2">
                  {profile.tag_box.map((item) => {
                    const Icon = iconMap[item.Icon];
                    if (!Icon) return null;

                    return (
                      <a
                        key={item.url}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={item.name}
                        className="flex h-9 w-9 items-center justify-center border border-hairline text-graphite transition-all duration-300 hover:border-ink hover:bg-ink hover:text-paper"
                      >
                        <Icon size={15} />
                      </a>
                    );
                  })}
                </div>
              </div>

              <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-4">
                {profile.stats.map((stat) => (
                  <div key={stat.label} className="border-l border-hairline pl-3">
                    <dt className="font-display text-2xl leading-none text-ink">{stat.value}</dt>
                    <dd className="mt-1.5 text-[9px] uppercase leading-snug tracking-[0.16em] text-stone">
                      {stat.label}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 text-[10px] tracking-[0.12em] text-stone">
                <p>
                  {profile.location} ·{" "}
                  <a href={`mailto:${profile.email}`} className="text-graphite hover:text-ink">
                    {profile.email}
                  </a>
                </p>
                <p className="inline-flex items-center gap-2">
                  SCROLL TO EXPLORE
                  <span aria-hidden="true" className="h-px w-8 bg-stone/60" />
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial ticker */}
      <div className="overflow-hidden border-b border-hairline bg-ink">
        <div className="marquee-track flex w-max items-center py-3 text-paper">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1}
              className="flex shrink-0 items-center gap-8 pr-8"
            >
              {MARQUEE_WORDS.map((word) => (
                <span key={`${copy}-${word}`} className="flex items-center gap-8">
                  <span className="text-[10px] uppercase tracking-[0.3em]">{word}</span>
                  <span className="text-[8px] text-paper/40">◆</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

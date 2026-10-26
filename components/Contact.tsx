import { IconType } from "react-icons";
import { FaBehance, FaInstagram, FaLinkedin } from "react-icons/fa";
import { Profile } from "@/types/portfolio";

const iconMap: Record<string, IconType> = {
  Instagram: FaInstagram,
  Linkedin: FaLinkedin,
  Behance: FaBehance,
};

export function Contact({ profile }: { profile: Profile }) {
  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden border-b border-paper/10 bg-ink px-6 py-24 text-paper sm:px-12 lg:px-16 lg:py-28"
    >
      <p
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 right-0 select-none font-display text-[22vw] leading-none tracking-[-0.06em] text-paper/[0.035]"
      >
        SL
      </p>

      <div className="relative mx-auto max-w-[1400px]">
        <div className="grid gap-14 lg:grid-cols-[1.18fr_0.82fr] lg:gap-20">
          <div>
            <p className="text-[10px] tracking-[0.32em] text-paper/45">06 / CONTACT</p>
            <h2 className="mt-5 font-display text-5xl leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl">
              Let’s make
              <br />
              <span className="italic text-paper/55">something considered.</span>
            </h2>
            <p className="mt-7 max-w-lg text-sm leading-7 text-paper/60">
              I’m open to fashion design, styling, garment development, and creative collaborations.
              For commissions, roles, or a closer look at the work, write to me.
            </p>

            <a
              href={`mailto:${profile.email}`}
              className="group mt-10 inline-flex items-center gap-4 border-b border-paper/30 pb-2 font-display text-2xl tracking-tight text-paper transition-colors hover:border-paper sm:text-3xl"
            >
              {profile.email}
              <span
                aria-hidden="true"
                className="text-base transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              >
                ↗
              </span>
            </a>

            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href={profile.cvHref}
                download
                className="inline-flex h-11 items-center gap-3 border border-paper/30 px-4 text-[9px] tracking-[0.18em] transition-colors hover:bg-paper hover:text-ink"
              >
                DOWNLOAD CV
                <span aria-hidden="true">↓</span>
              </a>
              <a
                href={profile.portfolioHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-3 px-2 text-[9px] tracking-[0.18em] text-paper/70 underline decoration-paper/25 underline-offset-4 transition-colors hover:text-paper hover:decoration-paper"
              >
                FULL PORTFOLIO PDF
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <div className="grid content-start gap-7 border-t border-paper/15 pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <div>
              <p className="text-[9px] uppercase tracking-[0.24em] text-paper/40">Location</p>
              <p className="mt-2 text-sm text-paper/80">{profile.location}</p>
            </div>
            <div>
              <p className="text-[9px] uppercase tracking-[0.24em] text-paper/40">Phone</p>
              <a
                href={`tel:${profile.phone.replace(/[^+\d]/g, "")}`}
                className="mt-2 inline-block text-sm text-paper/80 transition-colors hover:text-paper"
              >
                {profile.phone}
              </a>
            </div>
            <div>
              <p className="text-[9px] uppercase tracking-[0.24em] text-paper/40">Follow</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {profile.tag_box.map((item) => {
                  const Icon = iconMap[item.Icon];
                  if (!Icon) return null;

                  return (
                    <a
                      key={item.url}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-paper/20 px-3 py-2 text-[9px] tracking-[0.12em] text-paper/70 transition-colors hover:border-paper hover:bg-paper hover:text-ink"
                    >
                      <Icon size={12} />
                      {item.name}
                    </a>
                  );
                })}
              </div>
            </div>
            <div>
              <p className="text-[9px] uppercase tracking-[0.24em] text-paper/40">Availability</p>
              <p className="mt-2 inline-flex items-center gap-2 text-sm text-paper/80">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-paper motion-reduce:animate-none" />
                {profile.availability}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

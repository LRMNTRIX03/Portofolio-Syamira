import { Profile, SkillGroup } from "@/types/portfolio";
import { Reveal } from "./Reveal";

interface Props {
  profile: Profile;
  skills: SkillGroup[];
}

export function About({ profile, skills }: Props) {
  return (
    <section
      id="about"
      className="scroll-mt-24 border-b border-hairline px-6 py-24 sm:px-12 lg:px-16 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal>
            <p className="text-[10px] tracking-[0.32em] text-stone">02 / PROFILE</p>
            <h2 className="mt-5 font-display text-4xl leading-[1.02] tracking-tight text-ink sm:text-5xl">
              Quietly considered.
              <br />
              <span className="italic text-graphite">Precisely made.</span>
            </h2>
            <p className="mt-7 max-w-xl text-sm leading-7 text-graphite text-justify">{profile.longBio}</p>

            <dl className="mt-10 border-y border-hairline">
              <div className="grid grid-cols-[0.8fr_1.2fr] gap-4 border-b border-hairline py-4">
                <dt className="text-[9px] uppercase tracking-[0.24em] text-stone">Based in</dt>
                <dd className="text-sm text-graphite">{profile.location}</dd>
              </div>
              <div className="grid grid-cols-[0.8fr_1.2fr] gap-4 border-b border-hairline py-4">
                <dt className="text-[9px] uppercase tracking-[0.24em] text-stone">Focus</dt>
                <dd className="text-sm text-graphite">
                  Fashion design · Styling · Textile craft
                </dd>
              </div>
              <div className="grid grid-cols-[0.8fr_1.2fr] gap-4 py-4">
                <dt className="text-[9px] uppercase tracking-[0.24em] text-stone">Currently</dt>
                <dd className="text-sm text-graphite">{profile.availability}</dd>
              </div>
            </dl>

            <a
              href={profile.cvHref}
              download
              className="group mt-8 inline-flex items-center gap-4 border-b border-ink pb-2 text-[10px] tracking-[0.22em] text-ink"
            >
              DOWNLOAD FULL CV
              <span aria-hidden="true" className="transition-transform group-hover:translate-y-0.5">
                ↓
              </span>
            </a>
          </Reveal>

          <Reveal delay={120}>
            <div className="flex items-end justify-between gap-4 border-b border-ink pb-3">
              <p className="text-[10px] tracking-[0.3em] text-stone">CAPABILITIES</p>
              <p className="text-[9px] tracking-[0.18em] text-stone">
                {String(skills.length).padStart(2, "0")} DISCIPLINES
              </p>
            </div>

            <div className="mt-8 grid gap-x-10 gap-y-10 sm:grid-cols-2">
              {skills.map((group, index) => (
                <div key={group.id}>
                  <div className="flex items-baseline justify-between gap-4 border-b border-hairline pb-3">
                    <h3 className="font-display text-xl leading-tight text-ink">{group.title}</h3>
                    <span className="text-[9px] tracking-[0.18em] text-stone">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <ul className="mt-4 space-y-2.5">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-baseline gap-2.5 text-sm text-graphite">
                        <span aria-hidden="true" className="h-px w-3 shrink-0 bg-stone/60" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

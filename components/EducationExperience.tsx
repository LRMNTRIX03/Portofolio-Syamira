import {
  Certification,
  EducationEntry,
  ExperienceEntry,
  OrganizationEntry,
  Profile,
} from "@/types/portfolio";
import { Reveal } from "./Reveal";

interface Props {
  profile: Profile;
  education: EducationEntry[];
  experience: ExperienceEntry[];
  organizations: OrganizationEntry[];
  certifications: Certification[];
}

export function EducationExperience({
  profile,
  education,
  experience,
  organizations,
  certifications,
}: Props) {
  return (
    <section
      id="resume"
      className="scroll-mt-24 border-b border-hairline px-6 py-24 sm:px-12 lg:px-16 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px]">
        <Reveal className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] tracking-[0.32em] text-stone">03 / RESUME</p>
            <h2 className="mt-5 font-display text-4xl leading-[1.02] tracking-tight text-ink sm:text-5xl">
              Experience &amp; education
            </h2>
          </div>
          <div className="max-w-xs sm:text-right">
            <p className="text-xs leading-relaxed text-graphite">
              A working practice shaped by the studio, the runway, and the classroom.
            </p>
            <a
              href={profile.cvHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-4 inline-flex items-center gap-3 border-b border-ink pb-1.5 text-[10px] tracking-[0.2em] text-ink"
            >
              VIEW CV
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                ↗
              </span>
            </a>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-16 lg:grid-cols-[1.12fr_0.88fr] lg:gap-20">
          <div>
            <Reveal>
              <div className="flex items-end justify-between gap-4 border-b border-ink pb-3">
                <h3 className="text-[10px] tracking-[0.3em] text-ink">EXPERIENCE</h3>
                <span className="text-[9px] tracking-[0.18em] text-stone">
                  {String(experience.length).padStart(2, "0")} ROLES
                </span>
              </div>
            </Reveal>

            <ol>
              {experience.map((entry, index) => (
                <Reveal
                  key={entry.id}
                  as="li"
                  delay={index * 60}
                  className="group border-b border-hairline py-6"
                >
                  <div className="grid gap-4 sm:grid-cols-[7rem_1fr] sm:gap-6">
                    <div>
                      <p className="text-[10px] leading-relaxed tracking-[0.13em] text-graphite">
                        {entry.period}
                      </p>
                      <p className="mt-1.5 text-[9px] uppercase tracking-[0.16em] text-stone">
                        {entry.type}
                      </p>
                    </div>
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <h4 className="font-display text-xl leading-tight text-ink transition-colors group-hover:text-graphite">
                          {entry.role}
                        </h4>
                        <span className="pt-1 text-[9px] tracking-[0.18em] text-stone">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] tracking-[0.06em] text-stone">{entry.place}</p>
                      <p className="mt-3 max-w-xl text-sm leading-7 text-graphite">{entry.detail}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>

            <Reveal className="mt-12">
              <div className="flex items-end justify-between gap-4 border-b border-ink pb-3">
                <h3 className="text-[10px] tracking-[0.3em] text-ink">ORGANIZATIONS</h3>
                <span className="text-[9px] tracking-[0.18em] text-stone">
                  {String(organizations.length).padStart(2, "0")} ROLES
                </span>
              </div>
              <ul>
                {organizations.map((entry) => (
                  <li key={entry.id} className="border-b border-hairline py-5">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                      <h4 className="font-display text-lg text-ink">{entry.role}</h4>
                      <span className="text-[9px] tracking-[0.14em] text-stone">{entry.period}</span>
                    </div>
                    <p className="mt-1 text-[11px] tracking-[0.06em] text-stone">{entry.place}</p>
                    <p className="mt-2 max-w-xl text-sm leading-7 text-graphite">{entry.detail}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <aside>
            <Reveal>
              <div className="flex items-end justify-between gap-4 border-b border-ink pb-3">
                <h3 className="text-[10px] tracking-[0.3em] text-ink">EDUCATION</h3>
                <span className="text-[9px] tracking-[0.18em] text-stone">01 DEGREE</span>
              </div>

              {education.map((entry) => (
                <article key={entry.id} className="mt-6 border border-hairline p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <p className="text-[10px] tracking-[0.14em] text-graphite">{entry.period}</p>
                    {entry.meta ? (
                      <span className="border border-hairline px-2.5 py-1 text-[9px] tracking-[0.14em] text-graphite">
                        {entry.meta}
                      </span>
                    ) : null}
                  </div>
                  <h4 className="mt-4 font-display text-2xl leading-tight text-ink">{entry.title}</h4>
                  <p className="mt-2 text-[11px] leading-relaxed tracking-[0.05em] text-stone">
                    {entry.place}
                  </p>
                  <p className="mt-4 text-sm leading-7 text-graphite">{entry.detail}</p>

                  <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-hairline pt-5">
                    <div>
                      <dt className="font-display text-3xl leading-none text-ink">3.80</dt>
                      <dd className="mt-2 text-[9px] uppercase tracking-[0.16em] text-stone">
                        GPA / 4.00
                      </dd>
                    </div>
                    <div>
                      <dt className="font-display text-3xl leading-none text-ink">2026</dt>
                      <dd className="mt-2 text-[9px] uppercase tracking-[0.16em] text-stone">
                        Graduation
                      </dd>
                    </div>
                  </dl>
                </article>
              ))}
            </Reveal>

            <Reveal delay={100} className="mt-12">
              <div className="flex items-end justify-between gap-4 border-b border-ink pb-3">
                <h3 className="text-[10px] tracking-[0.3em] text-ink">CERTIFICATIONS</h3>
                <span className="text-[9px] tracking-[0.18em] text-stone">
                  {String(certifications.length).padStart(2, "0")}
                </span>
              </div>
              <ul>
                {certifications.map((item, index) => (
                  <li
                    key={item.id}
                    className="grid grid-cols-[1.6rem_1fr] gap-3 border-b border-hairline py-4"
                  >
                    <span className="pt-0.5 text-[9px] tracking-[0.14em] text-stone">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <p className="text-sm leading-snug text-ink">{item.name}</p>
                        <span className="shrink-0 text-[9px] tracking-[0.12em] text-stone">
                          {item.period}
                        </span>
                      </div>
                      <p className="mt-1 text-[10px] leading-relaxed text-stone">{item.issuer}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </aside>
        </div>
      </div>
    </section>
  );
}

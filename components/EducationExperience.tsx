import { EducationEntry, ExperienceEntry } from "@/types/portfolio";
import { Reveal } from "./Reveal";

interface Props {
  education: EducationEntry[];
  experience: ExperienceEntry[];
}

export function EducationExperience({ education, experience }: Props) {
  return (
    <section id="education" className="border-t border-hairline px-6 py-24 sm:px-12 lg:px-16">
      <Reveal>
        <p className="text-xs tracking-[0.3em] text-stone">RIWAYAT</p>
        <h2 className="mt-3 font-display text-4xl tracking-tight text-ink sm:text-5xl">
          Pendidikan &amp; Pengalaman
        </h2>
      </Reveal>

      <div className="mt-16 grid grid-cols-1 gap-16 lg:grid-cols-2">
        <div>
          <Reveal>
            <h3 className="text-xs tracking-[0.25em] text-stone">PENDIDIKAN</h3>
          </Reveal>
          <ul className="mt-6 flex flex-col">
            {education.map((entry, i) => (
              <Reveal key={entry.id} as="li" delay={i * 80} className="border-t border-hairline py-6 first:border-t-0">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h4 className="font-display text-xl text-ink">{entry.title}</h4>
                  <span className="text-xs tracking-[0.15em] text-stone">{entry.period}</span>
                </div>
                <p className="mt-1 text-sm text-graphite">{entry.place}</p>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-graphite">{entry.detail}</p>
              </Reveal>
            ))}
          </ul>
        </div>

        <div>
          <Reveal>
            <h3 className="text-xs tracking-[0.25em] text-stone">PENGALAMAN</h3>
          </Reveal>
          <ul className="mt-6 flex flex-col">
            {experience.map((entry, i) => (
              <Reveal key={entry.id} as="li" delay={i * 80} className="border-t border-hairline py-6 first:border-t-0">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h4 className="font-display text-xl text-ink">{entry.role}</h4>
                  <span className="text-xs tracking-[0.15em] text-stone">{entry.period}</span>
                </div>
                <p className="mt-1 text-sm text-graphite">{entry.place}</p>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-graphite">{entry.detail}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

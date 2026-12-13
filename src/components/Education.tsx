import { Calendar, GraduationCap } from 'lucide-react';
import { EDUCATION_DATA } from '../data/portfolioData';
import { SpotlightCard } from './MotionPrimitives';
import { SectionHeader } from './SectionHeader';

/** Dedicated Education section showcasing B.Tech CSE degree, college, score, and core CS coursework. */
export function Education() {
  const { education } = EDUCATION_DATA;

  return (
    <section
      id="education"
      className="relative overflow-hidden bg-[#09090C] px-4 py-20 sm:px-6 md:py-28 lg:px-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[280px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.08)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        <SectionHeader
          eyebrow={EDUCATION_DATA.eyebrow}
          title={EDUCATION_DATA.title}
          subtitle={EDUCATION_DATA.subtitle}
        />

        <SpotlightCard className="surface-card top-accent-line rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-6 md:flex-row md:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-violet-500/35 bg-violet-500/10">
                <GraduationCap className="h-6 w-6 text-violet-300" aria-hidden="true" />
              </div>

              <div>
                <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                  {education.degree}
                </h3>
                <p className="mt-1 text-base font-medium text-violet-300">
                  {education.institution}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 md:flex-col md:items-end">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#09090C] px-3 py-1 font-mono text-xs text-zinc-300 tabular-nums">
                <Calendar className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
                <span>{education.period}</span>
              </span>

              <div className="inline-flex items-baseline gap-2 rounded-lg border border-violet-500/35 bg-violet-500/10 px-3.5 py-1.5">
                <span className="font-mono text-[11px] text-zinc-300 uppercase">
                  {education.scoreLabel}:
                </span>
                <span className="font-mono text-base font-extrabold text-white tabular-nums">
                  {education.score}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <p className="mb-3 font-mono text-[11px] font-medium tracking-wider text-zinc-500 uppercase">
              Core Computer Science Foundations
            </p>
            <ul className="flex flex-wrap gap-2.5">
              {education.coursework.map((subject) => (
                <li
                  key={subject}
                  className="rounded-lg border border-white/10 bg-[#09090C]/85 px-3 py-1.5 font-mono text-xs text-zinc-300"
                >
                  {subject}
                </li>
              ))}
            </ul>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}

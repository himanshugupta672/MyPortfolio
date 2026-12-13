import { Briefcase, Calendar, Layers, MapPin } from 'lucide-react';
import { EXPERIENCE_DATA, type ExperienceItem } from '../data/portfolioData';
import { SpotlightCard } from './MotionPrimitives';
import { SectionHeader } from './SectionHeader';

function ExperienceCard({ item, index }: { item: ExperienceItem; index: number }) {
  return (
    <div className="relative pl-10 sm:pl-14">
      {/* Timeline milestone node */}
      <div
        aria-hidden="true"
        className="absolute top-6 left-0 flex h-8 w-8 items-center justify-center rounded-full border-2 border-violet-500/80 bg-[#09090C] font-mono text-[11px] font-bold text-violet-300 shadow-[0_0_16px_rgba(139,92,246,0.3)] sm:h-10 sm:w-10 sm:text-xs"
      >
        {item.companyMonogram}
      </div>

      <SpotlightCard delay={index * 0.08} className="surface-card top-accent-line rounded-2xl p-5 sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-start">
          <div>
            <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
              {item.role}
            </h3>
            <p className="mt-1 inline-flex items-center gap-2 text-base font-semibold text-violet-300">
              <Briefcase className="h-4 w-4 text-violet-400" aria-hidden="true" />
              <span>{item.company}</span>
            </p>
          </div>

          <div className="flex flex-col gap-1.5 text-xs text-zinc-400 sm:items-end sm:text-sm">
            <span className="inline-flex items-center gap-1.5 font-mono text-zinc-200">
              <Calendar className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
              <span>{item.period}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-zinc-400">
              <MapPin className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
              <span>{item.location}</span>
            </span>
          </div>
        </div>

        {/* Sonora Enterprise Platform Callout */}
        <div className="mt-5 rounded-xl border border-violet-500/25 bg-violet-500/[0.06] p-4">
          <div className="flex flex-wrap items-center gap-2">
            <Layers className="h-4 w-4 text-violet-400" aria-hidden="true" />
            <span className="font-mono text-[11px] font-semibold tracking-wider text-violet-300 uppercase">
              Primary Platform
            </span>
            <span className="text-sm font-semibold text-white">· {item.projectTitle}</span>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">{item.projectSummary}</p>
        </div>

        <ul className="mt-6 space-y-3">
          {item.bullets.map((bullet) => (
            <li
              key={bullet}
              className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300 sm:text-[15px]"
            >
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400"
              />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 border-t border-white/10 pt-5">
          <ul aria-label="Experience technologies" className="flex flex-wrap gap-2">
            {item.techStack.map((tech) => (
              <li
                key={tech}
                className="rounded-lg border border-white/10 bg-[#09090C]/80 px-2.5 py-1 font-mono text-xs text-zinc-300"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </SpotlightCard>
    </div>
  );
}

/** Section 04: Left-aligned vertical timeline highlighting enterprise .NET backend engineering. */
export function Experience() {
  return (
    <section
      id="experience"
      className="border-y border-white/10 bg-[#0D0D12] px-4 py-20 sm:px-6 md:py-28 lg:px-8"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          eyebrow={EXPERIENCE_DATA.eyebrow}
          title={EXPERIENCE_DATA.title}
          subtitle={EXPERIENCE_DATA.subtitle}
        />

        <div className="relative">
          {/* Continuous vertical timeline spine */}
          <div
            aria-hidden="true"
            className="absolute top-6 bottom-0 left-4 w-px bg-gradient-to-b from-violet-500/80 via-violet-500/30 to-transparent sm:left-5"
          />

          <div className="space-y-8">
            {EXPERIENCE_DATA.items.map((item, index) => (
              <ExperienceCard key={item.id} item={item} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

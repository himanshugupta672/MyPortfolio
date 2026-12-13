import { SKILLS_DATA, type SkillGroup } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';
import { TechIcon } from './Icons';
import { SpotlightCard } from './MotionPrimitives';

function SkillPill({ label }: { label: string }) {
  return (
    <li className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.02] px-3 py-1.5 text-xs font-medium text-zinc-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400/55 hover:bg-white/[0.05] hover:text-white sm:px-3.5 sm:py-2 sm:text-sm">
      <TechIcon name={label} />
      <span>{label}</span>
    </li>
  );
}

function SkillCategoryCard({ group, index }: { group: SkillGroup; index: number }) {
  const allSkills = group.secondaryItems
    ? [...group.items, ...group.secondaryItems]
    : group.items;

  return (
    <SpotlightCard
      delay={Math.min(index * 0.06, 0.24)}
      className="surface-card top-accent-line rounded-2xl border-violet-500/30 p-5 sm:p-7"
    >
      <h3 className="mb-5 text-center text-xl font-semibold tracking-tight text-zinc-200 sm:mb-6 sm:text-2xl">
        {group.title}
      </h3>

      <ul className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        {allSkills.map((skill) => (
          <SkillPill key={skill} label={skill} />
        ))}
      </ul>
    </SpotlightCard>
  );
}

/** Section 03: Reference-3-inspired centered 2-column category cards with subtle spotlight depth. */
export function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#09090C] px-4 py-20 sm:px-6 md:py-28 lg:px-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[320px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.12)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        <SectionHeader
          eyebrow={SKILLS_DATA.eyebrow}
          title={SKILLS_DATA.title}
          subtitle={SKILLS_DATA.subtitle}
          align="center"
        />

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {SKILLS_DATA.groups.map((group, index) => (
            <SkillCategoryCard key={group.id} group={group} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

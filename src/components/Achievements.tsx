import { ArrowUpRight, Award, Code2, Trophy } from 'lucide-react';
import { ACHIEVEMENTS_DATA, type AchievementStat } from '../data/portfolioData';
import { LeetCodeIcon } from './Icons';
import { SpotlightCard } from './MotionPrimitives';
import { SectionHeader } from './SectionHeader';

function AchievementIcon({ id }: { id: AchievementStat['id'] }) {
  switch (id) {
    case 'leetcode':
      return <LeetCodeIcon className="h-5 w-5 text-amber-400" />;
    case 'codechef':
      return <Code2 className="h-5 w-5 text-violet-400" aria-hidden="true" />;
    case 'codevita':
      return <Trophy className="h-5 w-5 text-fuchsia-400" aria-hidden="true" />;
  }
}

/** Dedicated Achievements section featuring verified competitive programming ratings and contest ranks. */
export function Achievements() {
  return (
    <section
      id="achievements"
      className="border-y border-white/10 bg-[#0D0D12] px-4 py-20 sm:px-6 md:py-28 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow={ACHIEVEMENTS_DATA.eyebrow}
          title={ACHIEVEMENTS_DATA.title}
          subtitle={ACHIEVEMENTS_DATA.subtitle}
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {ACHIEVEMENTS_DATA.items.map((item, idx) => (
            <SpotlightCard
              key={item.id}
              delay={idx * 0.06}
              className="surface-card top-accent-line rounded-2xl p-6 sm:p-7"
            >
              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#09090C]">
                      <AchievementIcon id={item.id} />
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-lg border border-violet-500/30 bg-violet-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-violet-300">
                      <Award className="h-3 w-3" aria-hidden="true" />
                      <span>{item.badge}</span>
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-white">{item.platform}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {item.description}
                  </p>

                  {item.profileUrl && (
                    <a
                      href={item.profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-violet-300 transition-colors hover:text-violet-200 sm:text-sm"
                    >
                      <span>View LeetCode Profile</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>

                <div className="mt-6 flex items-baseline justify-between border-t border-white/10 pt-4">
                  <span className="font-mono text-xs tracking-wider text-zinc-500 uppercase">
                    {item.metricLabel}
                  </span>
                  <span className="font-mono text-2xl font-extrabold text-white tabular-nums sm:text-3xl">
                    {item.metricValue}
                  </span>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}

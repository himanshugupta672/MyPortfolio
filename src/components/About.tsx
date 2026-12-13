import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import profilePhoto from '../assets/himanshu-profile.jpg';
import { ABOUT_DATA, PROFILE, SOCIAL_LINKS } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';
import { LinkedInIcon } from './Icons';
import { TiltFrame } from './MotionPrimitives';

/** Section 02: Two-column narrative and dark-framed portrait on pure charcoal-black surface. */
export function About() {
  const linkedInUrl =
    SOCIAL_LINKS.find((link) => link.id === 'linkedin')?.href ??
    'https://www.linkedin.com/in/himanshu-gupta-a3a00042a/';

  return (
    <section
      id="about"
      className="border-y border-white/10 bg-[#0D0D12] px-4 py-20 sm:px-6 md:py-28 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow={ABOUT_DATA.eyebrow} title={ABOUT_DATA.title} />

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-5 lg:col-span-7"
          >
            {ABOUT_DATA.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="max-w-[65ch] text-base leading-[1.75] text-zinc-400 sm:text-[17px]"
              >
                {paragraph}
              </p>
            ))}

            <div className="flex flex-wrap items-center gap-4 pt-3">
              <a
                href={linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-violet-500/45 bg-violet-500/10 px-5 text-sm font-semibold text-violet-200 transition-colors hover:border-violet-400/70 hover:bg-violet-500/20 hover:text-white"
              >
                <LinkedInIcon className="h-4 w-4 text-violet-400" />
                <span>Connect on LinkedIn</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#experience"
                className="inline-flex h-11 items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-zinc-300 transition-colors hover:text-violet-300"
              >
                <span>Explore Experience</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <TiltFrame maxTilt={2.5} className="mx-auto max-w-sm lg:max-w-none">
              <div className="surface-card top-accent-line rounded-2xl p-6 sm:p-8">
              <div className="relative mx-auto h-52 w-52 sm:h-60 sm:w-60">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-3 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.22)_0%,transparent_70%)]"
                />
                <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-violet-500/50 bg-[#09090C] shadow-xl shadow-black/60">
                  <img
                    src={profilePhoto}
                    alt={`${PROFILE.name} — ${PROFILE.role}`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full scale-[1.06] object-cover object-top"
                  />
                </div>
              </div>

              <div className="mt-6 text-center">
                <p className="text-lg font-semibold text-white">{PROFILE.name}</p>
                <p className="mt-0.5 font-mono text-xs text-violet-400">{PROFILE.role}</p>
              </div>

              <dl className="mt-6 divide-y divide-white/10 border-t border-white/10 pt-2">
                {ABOUT_DATA.details.map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3 text-xs sm:text-sm"
                  >
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 sm:text-xs">
                      {item.label}
                    </dt>
                    <dd className="text-right font-medium text-zinc-200">{item.value}</dd>
                  </div>
                ))}
              </dl>
              </div>
            </TiltFrame>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

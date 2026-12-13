import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Globe,
  Maximize2,
  ShieldCheck,
  Trophy,
  X,
} from 'lucide-react';
import { PROJECTS_DATA, type ProjectItem } from '../data/portfolioData';
import { GitHubIcon, TechIcon } from './Icons';
import { TiltFrame } from './MotionPrimitives';
import { SectionHeader } from './SectionHeader';

const AUTOPLAY_INTERVAL_MS = 2500;

function ProjectVisualPreview({
  project,
  activeIndex,
  isPaused,
  onChangeIndex,
  onOpenLightbox,
}: {
  project: ProjectItem;
  activeIndex: number;
  isPaused: boolean;
  onChangeIndex: (nextIndex: number) => void;
  onOpenLightbox: () => void;
}) {
  const shouldReduceMotion = useReducedMotion();
  const screens = project.screens;
  const activeScreen = screens[activeIndex];

  const goPrev = () => {
    onChangeIndex(activeIndex === 0 ? screens.length - 1 : activeIndex - 1);
  };

  const goNext = () => {
    onChangeIndex(activeIndex === screens.length - 1 ? 0 : activeIndex + 1);
  };

  return (
    <div className="flex w-full flex-col items-center justify-center border-b border-white/10 bg-[#0B0B11] p-4 sm:p-6 lg:border-r lg:border-b-0">
      <TiltFrame maxTilt={2.5} className="w-full">
        <div className="w-full overflow-hidden rounded-xl border border-white/15 bg-[#07070B] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.85),0_0_32px_-12px_rgba(139,92,246,0.2)] transition-shadow duration-300 hover:border-violet-500/40">
          {/* Minimal browser-window top bar */}
          <div className="flex items-center justify-between border-b border-white/10 bg-[#15151E] px-3.5 py-2.5">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-[#09090F] px-2.5 py-0.5 font-mono text-[11px] text-zinc-200">
              <Globe className="h-3 w-3 text-violet-400" aria-hidden="true" />
              <span>{project.domainLabel}</span>
            </div>

            <button
              type="button"
              onClick={onOpenLightbox}
              aria-label={`Expand ${project.title} screenshot`}
              title="View full-size screenshot"
              className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 font-mono text-[11px] text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
            >
              <span className="hidden sm:inline">{activeScreen.label}</span>
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Integrated live-animated image carousel viewport */}
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#09090F]">
            <button
              type="button"
              onClick={onOpenLightbox}
              aria-label={`Open full-size ${activeScreen.label} view`}
              className="relative block h-full w-full cursor-zoom-in focus:outline-none"
            >
              {screens.map((screen, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <img
                    key={screen.src}
                    src={screen.src}
                    alt={screen.alt}
                    decoding="async"
                    aria-hidden={!isActive}
                    className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-300 ease-out ${
                      isActive ? 'opacity-100' : 'pointer-events-none opacity-0'
                    }`}
                  />
                );
              })}
            </button>

            {screens.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label={`Previous ${project.title} screenshot`}
                  className="absolute top-1/2 left-1.5 z-10 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/75 text-white backdrop-blur-xs transition-colors hover:border-violet-400/70 hover:bg-violet-600/85 sm:left-2.5 sm:h-9 sm:w-9"
                >
                  <ChevronLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label={`Next ${project.title} screenshot`}
                  className="absolute top-1/2 right-1.5 z-10 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/75 text-white backdrop-blur-xs transition-colors hover:border-violet-400/70 hover:bg-violet-600/85 sm:right-2.5 sm:h-9 sm:w-9"
                >
                  <ChevronRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                </button>

                <span className="pointer-events-none absolute right-2 bottom-2 z-10 rounded-md border border-white/15 bg-black/80 px-2 py-0.5 font-mono text-[10px] text-zinc-200 backdrop-blur-xs sm:right-2.5 sm:bottom-2.5 sm:text-[11px]">
                  {activeIndex + 1} / {screens.length}
                </span>
              </>
            )}
          </div>
        </div>
      </TiltFrame>

      {/* Integrated compact pagination dots with live autoplay progress indicator */}
      {screens.length > 1 && (
        <div
          className="mt-4 flex items-center justify-center gap-2"
          role="tablist"
          aria-label={`${project.title} screenshot slides`}
        >
          {screens.map((screen, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={screen.label}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`View ${screen.label} screenshot`}
                onClick={() => onChangeIndex(idx)}
                className={`relative h-2 overflow-hidden rounded-full transition-all ${
                  isActive
                    ? 'w-7 bg-violet-500/25'
                    : 'w-2 bg-zinc-700 hover:bg-zinc-500'
                }`}
              >
                {isActive && (
                  <motion.span
                    key={`${activeIndex}-${isPaused ? 'paused' : 'play'}`}
                    initial={{ scaleX: isPaused || shouldReduceMotion ? 1 : 0 }}
                    animate={{ scaleX: 1 }}
                    transition={
                      isPaused || shouldReduceMotion
                        ? { duration: 0 }
                        : { duration: AUTOPLAY_INTERVAL_MS / 1000, ease: 'linear' }
                    }
                    className="absolute inset-0 origin-left rounded-full bg-violet-400"
                  />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function ProjectLightbox({
  project,
  activeIndex,
  onChangeIndex,
  onClose,
}: {
  project: ProjectItem;
  activeIndex: number;
  onChangeIndex: (nextIndex: number) => void;
  onClose: () => void;
}) {
  const screens = project.screens;
  const activeScreen = screens[activeIndex];

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') {
        onChangeIndex(activeIndex === 0 ? screens.length - 1 : activeIndex - 1);
      }
      if (e.key === 'ArrowRight') {
        onChangeIndex(activeIndex === screens.length - 1 ? 0 : activeIndex + 1);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, onChangeIndex, onClose, screens.length]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} screenshot viewer`}
      onClick={onClose}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0D0D14] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-white/10 bg-[#14141D] px-4 py-3">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">{project.title}</p>
            <p className="truncate font-mono text-xs text-zinc-400">
              {activeScreen.label} — {activeScreen.caption}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close screenshot viewer"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#09090F] text-zinc-300 transition-colors hover:border-violet-500/50 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="relative flex max-h-[75vh] items-center justify-center bg-[#07070A] p-2 sm:p-4">
          <img
            src={activeScreen.src}
            alt={activeScreen.alt}
            className="max-h-[70vh] w-auto max-w-full rounded-lg object-contain"
          />

          {screens.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  onChangeIndex(activeIndex === 0 ? screens.length - 1 : activeIndex - 1)
                }
                aria-label="Previous screenshot"
                className="absolute top-1/2 left-3 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/80 text-white transition-colors hover:border-violet-400 hover:bg-violet-600"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() =>
                  onChangeIndex(activeIndex === screens.length - 1 ? 0 : activeIndex + 1)
                }
                aria-label="Next screenshot"
                className="absolute top-1/2 right-3 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/80 text-white transition-colors hover:border-violet-400 hover:bg-violet-600"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function ProjectCard({ project, index }: { project: ProjectItem; index: number }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const isLinkBt = project.id === 'linkbt';

  useEffect(() => {
    if (lightboxOpen || project.screens.length <= 1) {
      return;
    }

    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % project.screens.length);
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearTimeout(timer);
  }, [activeIndex, lightboxOpen, project.screens.length]);

  return (
    <>
      <motion.article
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{
          duration: 0.45,
          delay: index * 0.08,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="surface-card top-accent-line overflow-hidden rounded-2xl"
      >
        {/* Balanced 50/50 split layout on desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:items-stretch">
          <ProjectVisualPreview
            project={project}
            activeIndex={activeIndex}
            isPaused={lightboxOpen}
            onChangeIndex={setActiveIndex}
            onOpenLightbox={() => setLightboxOpen(true)}
          />

          <div className="flex flex-col justify-between p-5 sm:p-8">
            <div className="space-y-4">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-violet-500/35 bg-violet-500/10 px-2.5 py-1 font-mono text-xs font-medium text-violet-300">
                  {isLinkBt ? (
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{project.category}</span>
                </span>

                <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                  {project.title}
                </h3>

                <p className="text-sm leading-relaxed text-zinc-300 sm:text-[15px]">
                  {project.summary}
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#09090F]/85 px-4 py-3">
                <p className="font-mono text-[11px] font-semibold tracking-wider text-violet-400 uppercase">
                  Engineering Contribution
                </p>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400 sm:text-[13px]">
                  {project.contribution}
                </p>
              </div>

              <ul className="space-y-2.5">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-300 sm:text-sm"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-violet-400"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-white/10 pt-5">
              <ul
                aria-label={`${project.title} technology stack`}
                className="flex flex-wrap gap-2"
              >
                {project.techStack.map((tech) => (
                  <li
                    key={tech}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#09090F]/90 px-2.5 py-1 font-mono text-xs text-zinc-200 transition-colors hover:border-violet-500/40"
                  >
                    <TechIcon name={tech} />
                    <span>{tech}</span>
                  </li>
                ))}
              </ul>

              {(project.liveUrl || project.githubUrl) && (
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#8B5CF6] px-4 text-xs font-semibold text-white shadow-md shadow-violet-950/40 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#7C3AED] hover:shadow-[0_0_20px_rgba(139,92,246,0.35)] active:scale-[0.98] sm:text-sm"
                    >
                      <span>Visit {project.domainLabel}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/15 bg-[#09090F] px-4 text-xs font-semibold text-zinc-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-500/50 hover:text-white active:scale-[0.98] sm:text-sm"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      <span>View Source</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.article>

      <AnimatePresence>
        {lightboxOpen && (
          <ProjectLightbox
            project={project}
            activeIndex={activeIndex}
            onChangeIndex={setActiveIndex}
            onClose={() => setLightboxOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}

/** Section 05: Vertically stacked 50/50 split project showcases with auto-advancing carousel and 3D depth. */
export function Projects() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#09090C] px-4 py-20 sm:px-6 md:py-28 lg:px-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-1/2 h-[320px] w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.1)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <SectionHeader
          eyebrow={PROJECTS_DATA.eyebrow}
          title={PROJECTS_DATA.title}
          subtitle={PROJECTS_DATA.subtitle}
        />

        <div className="space-y-10">
          {PROJECTS_DATA.items.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

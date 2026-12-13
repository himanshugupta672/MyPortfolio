import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, Download } from 'lucide-react';
import {
  PROFILE,
  RESUME_FILENAME,
  RESUME_URL,
  SOCIAL_LINKS,
} from '../data/portfolioData';
import { SocialIcon } from './Icons';

const heroFadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

/** Section 01: Reference-1-inspired deep black hero centering name, .NET identity, and CTAs. */
export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative flex min-h-svh items-center justify-center overflow-hidden bg-[#09090C] px-4 pt-24 pb-16 sm:px-6 lg:px-8"
    >
      {/* Subtle dual atmospheric ambient glow matching deep-black Reference 1 mood */}
      <motion.div
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? undefined
            : {
                scale: [1, 1.06, 1],
                opacity: [0.85, 1, 0.85],
              }
        }
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-1/2 left-1/2 h-[480px] w-[780px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_30%_45%,rgba(139,92,246,0.17),transparent_55%),radial-gradient(circle_at_70%_55%,rgba(236,72,153,0.12),transparent_55%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
        <motion.p
          variants={heroFadeUp}
          initial="hidden"
          animate="visible"
          custom={0.04}
          className="text-3xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-[4rem] lg:leading-[1.1]"
        >
          <span className="bg-gradient-to-r from-[#8B5CF6] via-[#D946EF] to-[#F43F5E] bg-clip-text text-transparent">
            Hi, I&apos;m {PROFILE.name}
          </span>
        </motion.p>

        <motion.h1
          variants={heroFadeUp}
          initial="hidden"
          animate="visible"
          custom={0.12}
          className="mt-2.5 text-2xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-[3.25rem] lg:leading-[1.12]"
        >
          {PROFILE.role}
        </motion.h1>

        <motion.p
          variants={heroFadeUp}
          initial="hidden"
          animate="visible"
          custom={0.18}
          className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg"
        >
          {PROFILE.heroDescription}
        </motion.p>

        <motion.div
          variants={heroFadeUp}
          initial="hidden"
          animate="visible"
          custom={0.24}
          className="mt-9 flex w-full flex-col items-center justify-center gap-3.5 sm:w-auto sm:flex-row"
        >
          <a
            href="#projects"
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#8B5CF6] px-6 text-sm font-semibold text-white shadow-lg shadow-violet-950/50 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#7C3AED] hover:shadow-[0_0_24px_rgba(139,92,246,0.35)] active:scale-[0.98] sm:w-auto"
          >
            <span>View Projects</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={RESUME_URL}
            download={RESUME_FILENAME}
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-violet-500/45 bg-[#6D28D9]/25 px-6 text-sm font-semibold text-violet-100 transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400/70 hover:bg-[#6D28D9]/45 hover:text-white active:scale-[0.98] sm:w-auto"
          >
            <Download className="h-4 w-4 text-violet-300" aria-hidden="true" />
            <span>Download Resume</span>
          </a>
        </motion.div>

        <motion.div
          variants={heroFadeUp}
          initial="hidden"
          animate="visible"
          custom={0.36}
          className="mt-7 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
        >
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
              aria-label={link.label}
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/10 bg-[#121218]/90 px-3 text-xs font-medium text-zinc-300 transition-colors hover:border-violet-500/45 hover:bg-[#181820] hover:text-white sm:text-sm"
            >
              <SocialIcon id={link.id} className="h-4 w-4 text-zinc-400" />
              <span>{link.label}</span>
            </a>
          ))}
        </motion.div>

        <motion.a
          href="#about"
          variants={heroFadeUp}
          initial="hidden"
          animate="visible"
          custom={0.42}
          className="mt-14 hidden items-center gap-2 rounded-full border border-white/10 bg-[#121218]/80 px-4 py-1.5 text-xs font-medium text-zinc-400 transition-colors hover:border-violet-500/40 hover:text-zinc-200 sm:inline-flex"
        >
          <span>Scroll to explore</span>
          <motion.span
            animate={shouldReduceMotion ? undefined : { y: [0, 3, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex"
          >
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </motion.span>
        </motion.a>
      </div>
    </section>
  );
}

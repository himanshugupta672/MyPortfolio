import { ArrowUp } from 'lucide-react';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolioData';
import { SocialIcon } from './Icons';

/** Minimal developer footer with title, social links, copyright year, and back-to-top anchor. */
export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#09090C] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="text-base font-bold tracking-tight text-white">{PROFILE.name}</p>
          <p className="mt-0.5 text-sm text-zinc-400">{PROFILE.role}</p>
        </div>

        <div className="flex items-center gap-3">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
              aria-label={link.label}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#121218] text-zinc-400 transition-colors hover:border-violet-500/45 hover:text-white"
            >
              <SocialIcon id={link.id} className="h-4 w-4" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4 text-xs text-zinc-500 sm:text-sm">
          <span>&copy; {currentYear} {PROFILE.name}</span>
          <a
            href="#hero"
            aria-label="Back to top"
            className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#121218] px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-violet-500/45 hover:text-white"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

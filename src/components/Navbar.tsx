import { useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Briefcase,
  Code2,
  Download,
  FolderKanban,
  GraduationCap,
  Mail,
  Menu,
  Trophy,
  User,
  X,
} from 'lucide-react';
import {
  NAV_ITEMS,
  PROFILE,
  RESUME_FILENAME,
  RESUME_URL,
  SOCIAL_LINKS,
} from '../data/portfolioData';
import { SocialIcon } from './Icons';

const NAV_ICON_MAP: Record<string, ReactNode> = {
  about: <User className="h-3.5 w-3.5" aria-hidden="true" />,
  skills: <Code2 className="h-3.5 w-3.5" aria-hidden="true" />,
  experience: <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />,
  projects: <FolderKanban className="h-3.5 w-3.5" aria-hidden="true" />,
  achievements: <Trophy className="h-3.5 w-3.5" aria-hidden="true" />,
  education: <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />,
  contact: <Mail className="h-3.5 w-3.5" aria-hidden="true" />,
};

/** Sticky single-row navigation bar matching the dark obsidian + violet aesthetic. */
export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const heroEl = document.getElementById('hero');
    const sectionElements = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    const targets = heroEl ? [heroEl, ...sectionElements] : sectionElements;
    if (targets.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id === 'hero' ? '' : entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        isScrolled || mobileMenuOpen
          ? 'border-b border-white/10 bg-[#09090C]/85 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <a
          href="#hero"
          onClick={() => setMobileMenuOpen(false)}
          className="inline-flex items-center gap-1.5 rounded-lg py-1 text-lg font-extrabold tracking-tight"
        >
          <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-rose-400 bg-clip-text text-transparent">
            {PROFILE.brandTitle}
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium transition-colors lg:px-3 ${
                    isActive
                      ? 'bg-white/10 text-white'
                      : 'text-zinc-400 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span className="hidden xl:inline-flex">{NAV_ICON_MAP[item.id]}</span>
                  <span>{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2.5">
          <a
            href={RESUME_URL}
            download={RESUME_FILENAME}
            className="hidden items-center gap-2 rounded-lg border border-violet-500/40 bg-violet-500/10 px-3.5 py-1.5 text-sm font-medium text-violet-200 transition-all hover:border-violet-400/70 hover:bg-violet-500/20 hover:text-white sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#121218] text-zinc-300 transition-colors hover:border-violet-500/40 hover:text-white md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/10 bg-[#09090C]/95 backdrop-blur-md md:hidden"
          >
            <div className="mx-auto max-w-6xl space-y-4 px-4 py-5 sm:px-6">
              <ul className="space-y-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex min-h-[44px] items-center gap-3 rounded-lg px-3.5 text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-white/10 text-white'
                            : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        {NAV_ICON_MAP[item.id]}
                        <span>{item.label}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className="border-t border-white/10 pt-4">
                <a
                  href={RESUME_URL}
                  download={RESUME_FILENAME}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-violet-500/45 bg-violet-500/15 px-4 text-sm font-medium text-violet-200 transition-colors hover:bg-violet-500/25"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>

                <div className="mt-4 flex items-center justify-center gap-3">
                  {SOCIAL_LINKS.map((link) => (
                    <a
                      key={link.id}
                      href={link.href}
                      target={link.external ? '_blank' : undefined}
                      rel={link.external ? 'noopener noreferrer' : undefined}
                      aria-label={link.label}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#121218] text-zinc-400 transition-colors hover:border-violet-500/50 hover:text-white"
                    >
                      <SocialIcon id={link.id} className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

import { motion } from 'framer-motion';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

/** Shared section heading combining monospace eyebrow index, crisp display H2, and optional subtitle. */
export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
}: SectionHeaderProps) {
  const alignmentClasses =
    align === 'center' ? 'mx-auto max-w-2xl text-center items-center' : 'max-w-2xl text-left items-start';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-12 flex flex-col ${alignmentClasses}`}
    >
      <div className="mb-3 inline-flex items-center gap-2.5 font-mono text-xs font-medium tracking-[0.14em] text-violet-400 uppercase">
        <span className="h-px w-6 bg-violet-500/70" aria-hidden="true" />
        <span>{eyebrow}</span>
        {align === 'center' && <span className="h-px w-6 bg-violet-500/70" aria-hidden="true" />}
      </div>
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-zinc-400 sm:text-[17px]">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

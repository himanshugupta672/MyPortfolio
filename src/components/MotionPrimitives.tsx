import type { PointerEvent, ReactNode } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/** Elevated dark card with subtle GPU-composited cursor spotlight sheen and micro-lift. */
export function SpotlightCard({ children, className = '', delay = 0 }: SpotlightCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const spotlightBg = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, rgba(139, 92, 246, 0.12), transparent 80%)`;

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    if (shouldReduceMotion || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handlePointerLeave = () => {
    mouseX.set(-300);
    mouseY.set(-300);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`group relative overflow-hidden transition-transform duration-300 hover:-translate-y-0.5 ${className}`}
    >
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{ background: spotlightBg }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      )}
      <div className="relative z-10 flex h-full flex-col">{children}</div>
    </motion.article>
  );
}

interface TiltFrameProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

/** Subtle interactive 3D perspective container (capped tilt on mouse hover, disabled for reduced motion/touch). */
export function TiltFrame({ children, className = '', maxTilt = 2.5 }: TiltFrameProps) {
  const shouldReduceMotion = useReducedMotion();
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);

  const rotateX = useSpring(useTransform(normY, [-0.5, 0.5], [maxTilt, -maxTilt]), {
    stiffness: 220,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(normX, [-0.5, 0.5], [-maxTilt, maxTilt]), {
    stiffness: 220,
    damping: 26,
  });

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    normX.set((e.clientX - rect.left) / rect.width - 0.5);
    normY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    normX.set(0);
    normY.set(0);
  };

  return (
    <div style={{ perspective: 1100 }} className={`w-full ${className}`}>
      <motion.div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={shouldReduceMotion ? undefined : { rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="w-full"
      >
        {children}
      </motion.div>
    </div>
  );
}

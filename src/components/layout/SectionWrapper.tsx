import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export interface SectionWrapperProps {
  id: string;
  children: ReactNode;
  chapterNumber?: string;
  surface?: 'abyss' | 'navy' | 'charcoal';
  ambientGlow?: 'purple' | 'orange' | 'cyan' | 'none';
  compact?: boolean;
  className?: string;
}

const SURFACE_BG = {
  abyss: 'bg-[var(--zapp-bg-abyss)]',
  navy: 'bg-[var(--zapp-bg-navy)]',
  charcoal: 'bg-[#0b0d1f]',
} as const;

const GLOW_GRADIENT = {
  purple:
    'radial-gradient(60% 50% at 50% 0%, rgba(142, 32, 202, 0.2), rgba(76, 24, 115, 0.06) 55%, transparent 100%)',
  orange:
    'radial-gradient(55% 48% at 80% 10%, rgba(255, 107, 26, 0.15), rgba(255, 184, 0, 0.04) 55%, transparent 100%)',
  cyan:
    'radial-gradient(55% 48% at 20% 15%, rgba(32, 136, 200, 0.16), rgba(142, 32, 202, 0.05) 55%, transparent 100%)',
  none: 'none',
} as const;

/**
 * Reusable presentation section container with anchor offset, subtle ambient
 * lighting, mobile-first spacing, and reduced-motion-safe reveal.
 */
export function SectionWrapper({
  id,
  children,
  chapterNumber,
  surface = 'abyss',
  ambientGlow = 'none',
  compact = false,
  className = '',
}: SectionWrapperProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id={id}
      data-chapter={chapterNumber}
      className={[
        'relative scroll-mt-16 overflow-x-clip border-t border-white/[0.06]',
        SURFACE_BG[surface],
        compact ? 'py-12 sm:py-16' : 'py-[var(--section-py)]',
        className,
      ].join(' ')}
    >
      {ambientGlow !== 'none' && (
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: GLOW_GRADIENT[ambientGlow] }}
          aria-hidden="true"
        />
      )}

      <motion.div
        className="relative z-10 mx-auto w-full max-w-6xl px-[var(--container-px)]"
        initial={prefersReducedMotion ? false : { opacity: 0.92, y: 10 }}
        whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </section>
  );
}

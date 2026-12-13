import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export interface FeatureCardProps {
  title: string;
  description: string;
  icon?: ReactNode;
  eyebrow?: string;
  tag?: string;
  accent?: 'orange' | 'purple' | 'yellow' | 'cyan';
  onClick?: () => void;
  className?: string;
}

const TOP_BAR_CLASSES = {
  orange: 'from-[var(--zapp-orange)] to-[var(--zapp-yellow)]',
  purple: 'from-[var(--zapp-purple)] to-[var(--zapp-cyan)]',
  yellow: 'from-[var(--zapp-yellow)] to-[var(--zapp-orange)]',
  cyan: 'from-[var(--zapp-cyan)] to-[var(--zapp-purple)]',
} as const;

const ICON_BG_CLASSES = {
  orange: 'bg-[var(--zapp-orange)]/15 text-[var(--zapp-orange)] border-[var(--zapp-orange)]/30',
  purple: 'bg-[var(--zapp-purple)]/20 text-[var(--zapp-purple-bright)] border-[var(--zapp-purple)]/40',
  yellow: 'bg-[var(--zapp-yellow)]/15 text-[var(--zapp-yellow)] border-[var(--zapp-yellow)]/30',
  cyan: 'bg-[var(--zapp-cyan)]/15 text-[var(--zapp-cyan)] border-[var(--zapp-cyan)]/35',
} as const;

/**
 * Modular surface card for attractions, digital pillars, and proposal highlights.
 */
export function FeatureCard({
  title,
  description,
  icon,
  eyebrow,
  tag,
  accent = 'purple',
  onClick,
  className = '',
}: FeatureCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const isInteractive = Boolean(onClick);

  const content = (
    <>
      <div
        className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${TOP_BAR_CLASSES[accent]}`}
        aria-hidden="true"
      />

      <div className="flex items-start justify-between gap-3">
        {icon && (
          <div
            className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${ICON_BG_CLASSES[accent]}`}
            aria-hidden="true"
          >
            {icon}
          </div>
        )}

        {tag && (
          <span className="ml-auto rounded-full border border-white/12 bg-white/5 px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--color-text-secondary)]">
            {tag}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        {eyebrow && (
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
            {eyebrow}
          </span>
        )}
        <h3 className="text-[length:var(--text-card-title)] font-bold leading-snug text-white">
          {title}
        </h3>
        <p className="text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-[15px]">
          {description}
        </p>
      </div>
    </>
  );

  const sharedClasses = [
    'relative flex flex-col gap-4 overflow-hidden rounded-[var(--radius-md)]',
    'border border-[var(--color-border-subtle)] bg-[var(--color-surface)] p-5 sm:p-6',
    'text-left shadow-[var(--shadow-card)] transition-colors duration-200',
    'hover:border-[var(--color-border-strong)] hover:bg-[var(--color-surface-hover)]',
    isInteractive ? 'cursor-pointer w-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const motionProps = prefersReducedMotion
    ? {}
    : {
        whileHover: { y: -3 },
        whileTap: isInteractive ? { scale: 0.99 } : undefined,
        transition: { duration: 0.18, ease: 'easeOut' as const },
      };

  if (isInteractive) {
    return (
      <motion.button
        type="button"
        onClick={onClick}
        className={sharedClasses}
        {...motionProps}
      >
        {content}
      </motion.button>
    );
  }

  return (
    <motion.article className={sharedClasses} {...motionProps}>
      {content}
    </motion.article>
  );
}

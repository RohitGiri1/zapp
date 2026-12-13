import type { ReactNode } from 'react';

export interface SectionHeadingProps {
  eyebrow?: string;
  chapterNumber?: string;
  title: string;
  highlight?: string;
  description?: string;
  as?: 'h1' | 'h2' | 'h3';
  align?: 'left' | 'center';
  accentColor?: 'orange' | 'purple' | 'yellow' | 'cyan';
  action?: ReactNode;
  className?: string;
}

const ACCENT_MAP = {
  orange: 'text-[var(--zapp-orange)]',
  purple: 'text-[var(--zapp-purple-bright)]',
  yellow: 'text-[var(--zapp-yellow)]',
  cyan: 'text-[var(--zapp-cyan)]',
} as const;

const DOT_MAP = {
  orange: 'bg-[var(--zapp-orange)]',
  purple: 'bg-[var(--zapp-purple)]',
  yellow: 'bg-[var(--zapp-yellow)]',
  cyan: 'bg-[var(--zapp-cyan)]',
} as const;

/**
 * Consistent editorial presentation heading with optional chapter index,
 * semantic heading level, highlight span, and readable body lead.
 */
export function SectionHeading({
  eyebrow,
  chapterNumber,
  title,
  highlight,
  description,
  as = 'h2',
  align = 'left',
  accentColor = 'orange',
  action,
  className = '',
}: SectionHeadingProps) {
  const HeadingTag = as;
  const isCentered = align === 'center';

  const sizeClass =
    as === 'h1'
      ? 'text-[length:var(--text-hero)] leading-[1.04]'
      : as === 'h2'
        ? 'text-[length:var(--text-section)] leading-[1.1]'
        : 'text-[length:var(--text-card-title)] leading-[1.2]';

  return (
    <div
      className={[
        'flex flex-col gap-3 sm:gap-4',
        isCentered ? 'items-center text-center' : 'items-start text-left',
        className,
      ].join(' ')}
    >
      {(eyebrow || chapterNumber) && (
        <div className="inline-flex max-w-full items-center gap-2 rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface)]/80 px-3 py-1.5 sm:gap-2.5 sm:rounded-full sm:px-3.5">
          <span
            className={`h-2 w-2 shrink-0 rounded-full ${DOT_MAP[accentColor]}`}
            aria-hidden="true"
          />
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.09em] text-[var(--color-text-secondary)] sm:text-xs sm:tracking-[0.14em]">
            {chapterNumber ? `${chapterNumber} · ` : ''}
            {eyebrow}
          </span>
        </div>
      )}

      <HeadingTag className={`font-bold text-white ${sizeClass}`}>
        {title}
        {highlight && (
          <>
            {' '}
            <span className={ACCENT_MAP[accentColor]}>{highlight}</span>
          </>
        )}
      </HeadingTag>

      {description && (
        <p
          className={[
            'max-w-[60ch] text-[length:var(--text-body-lg)] leading-relaxed text-[var(--color-text-secondary)]',
            isCentered ? 'mx-auto' : '',
          ].join(' ')}
        >
          {description}
        </p>
      )}

      {action && <div className="pt-2">{action}</div>}
    </div>
  );
}

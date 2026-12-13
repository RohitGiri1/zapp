import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

export interface ImagePanelProps {
  src: string;
  alt: string;
  aspect?: '16/9' | '4/3' | '3/2' | '16/10' | '4/5';
  caption?: string;
  badge?: string;
  parallax?: boolean;
  priority?: 'high' | 'default';
  overlay?: 'dark' | 'brand' | 'subtle';
  className?: string;
}

const ASPECT_CLASSES: Record<NonNullable<ImagePanelProps['aspect']>, string> = {
  '16/9': 'aspect-video',
  '4/3': 'aspect-[4/3]',
  '3/2': 'aspect-[3/2]',
  '16/10': 'aspect-[16/10]',
  '4/5': 'aspect-[4/5]',
};

const OVERLAY_CLASSES: Record<NonNullable<ImagePanelProps['overlay']>, string> = {
  dark: 'bg-gradient-to-t from-[#070815]/90 via-[#070815]/30 to-transparent',
  brand: 'bg-gradient-to-tr from-[#070815]/90 via-[#4c1873]/35 to-transparent',
  subtle: 'bg-gradient-to-t from-[#070815]/65 via-transparent to-transparent',
};

/**
 * Aspect-ratio-locked media frame with optional scroll-linked gentle parallax
 * and atmospheric dark overlay for legible captions on mobile & desktop.
 */
export function ImagePanel({
  src,
  alt,
  aspect = '16/10',
  caption,
  badge,
  parallax = true,
  priority = 'default',
  overlay = 'dark',
  className = '',
}: ImagePanelProps) {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);
  const enableParallax = parallax && !prefersReducedMotion;

  return (
    <figure
      ref={containerRef}
      className={[
        'group relative overflow-hidden rounded-[var(--radius-lg)]',
        'border border-[var(--color-border-subtle)] bg-[var(--color-surface)]',
        'shadow-[var(--shadow-card)]',
        ASPECT_CLASSES[aspect],
        className,
      ].join(' ')}
    >
      <motion.img
        src={src}
        alt={alt}
        loading={priority === 'high' ? 'eager' : 'lazy'}
        fetchPriority={priority === 'high' ? 'high' : undefined}
        decoding={priority === 'high' ? 'sync' : 'async'}
        style={enableParallax ? { y } : undefined}
        className={[
          'h-full w-full object-cover object-center',
          enableParallax ? 'scale-[1.08]' : 'scale-100',
        ].join(' ')}
      />

      <div
        className={`pointer-events-none absolute inset-0 ${OVERLAY_CLASSES[overlay]}`}
        aria-hidden="true"
      />

      {badge && (
        <div className="absolute left-3.5 top-3.5 z-10 rounded-full border border-white/15 bg-[#070815]/80 px-3 py-1 backdrop-blur-sm">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--zapp-yellow)]">
            {badge}
          </span>
        </div>
      )}

      {caption && (
        <figcaption className="absolute inset-x-0 bottom-0 z-10 p-4 sm:p-5">
          <p className="text-sm font-medium text-white/95 sm:text-base">{caption}</p>
        </figcaption>
      )}
    </figure>
  );
}

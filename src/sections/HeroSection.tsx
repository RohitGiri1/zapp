import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Sparkles } from 'lucide-react';
import zappBowlingImg from '../assets/zapp-bowling.webp';
import { Button } from '../components/ui/Button';
import { HERO_SECTION_ID, PROPOSAL_CHAPTERS } from '../data/proposal';
import { useSmoothScroll } from '../hooks/useSmoothScroll';

/**
 * Preliminary Phase 1 landing hero validating ZAPP India's visual direction,
 * mobile-first typography hierarchy, and atmospheric adventure-tech backdrop.
 */
export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollToSection } = useSmoothScroll();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const firstChapterId = PROPOSAL_CHAPTERS[0]?.id ?? 'the-big-vision';

  return (
    <section
      ref={heroRef}
      id={HERO_SECTION_ID}
      data-chapter="00"
      className="relative flex min-h-[calc(100dvh-var(--header-height))] items-center overflow-hidden bg-[var(--zapp-bg-abyss)] pb-24 pt-10 sm:pb-20 sm:pt-14"
    >
      {/* Full-bleed real ZAPP India adventure park photography */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: bgY }}
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <img
          src={zappBowlingImg}
          alt=""
          fetchPriority="high"
          decoding="sync"
          className="h-full w-full scale-[1.06] object-cover object-center opacity-65 sm:opacity-70"
        />
      </motion.div>

      {/* Directional dark navy + ZAPP purple scrims for crisp text contrast */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070815] via-[#070815]/75 to-[#121147]/45"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#070815]/95 via-[#070815]/65 to-transparent"
        aria-hidden="true"
      />

      {/* Subtle brand energy accent glow */}
      <div
        className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full opacity-35 blur-3xl sm:h-[26rem] sm:w-[26rem]"
        style={{
          background:
            'radial-gradient(circle, rgba(142, 32, 202, 0.55) 0%, rgba(255, 107, 26, 0.25) 55%, transparent 75%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-[var(--container-px)]">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="flex max-w-3xl flex-col items-start gap-5 sm:gap-6"
        >
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[var(--zapp-yellow)]/35 bg-[#0d0e26]/85 px-3 py-1.5 backdrop-blur-sm sm:px-3.5">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[var(--zapp-yellow)]" aria-hidden="true" />
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--zapp-yellow)] sm:text-xs sm:tracking-[0.14em]">
              A DIGITAL GROWTH PROPOSAL FOR ZAPP INDIA
            </span>
          </div>

          <h1 className="text-[length:var(--text-hero)] font-bold leading-[1.04] tracking-tight text-white">
            THE FUTURE OF FUN IS{' '}
            <span className="bg-gradient-to-r from-[var(--zapp-orange)] via-[var(--zapp-yellow)] to-[var(--zapp-orange)] bg-clip-text text-transparent">
              DIGITAL.
            </span>
          </h1>

          <p className="max-w-[52ch] text-[length:var(--text-body-lg)] leading-relaxed text-[var(--color-text-secondary)] sm:text-xl">
            Transforming every ZAPP visit into a connected, personalized and rewarding experience.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button
              variant="primary"
              size="lg"
              onClick={() => scrollToSection(firstChapterId)}
              rightIcon={<ArrowDown className="h-4 w-4" />}
            >
              Explore the Vision
            </Button>

            <span className="font-mono text-[11px] text-[var(--color-text-muted)] sm:pl-2 sm:text-xs">
              Ludhiana Flagship · 8-Chapter Interactive Deck
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

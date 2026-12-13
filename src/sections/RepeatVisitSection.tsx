import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Bell,
  CalendarPlus,
  Check,
  Minus,
  RefreshCw,
  Share2,
  Sparkles,
  Ticket,
} from 'lucide-react';
import { SectionWrapper } from '../components/layout/SectionWrapper';
import { SectionHeading } from '../components/ui/SectionHeading';

const WITHOUT_ITEMS = [
  'Customer visits.',
  'Enjoys the experience.',
  'Leaves.',
  'No clearly presented ongoing engagement journey.',
  'Potential opportunity for another visit remains untapped.',
];

const WITH_ITEMS = [
  'Customer visits.',
  'Earns loyalty points.',
  'Receives personalized offers.',
  'Gets birthday and event reminders.',
  'Refers friends.',
  'Books the next experience.',
];

interface CycleStage {
  id: string;
  label: string;
  caption: string;
  detail: string;
  icon: typeof Ticket;
  accent: string;
}

const CYCLE_STAGES: CycleStage[] = [
  {
    id: 'visit',
    label: 'VISIT',
    caption: 'Check in & play',
    detail: 'Guests scan in at ZAPP Ludhiana for trampoline, VR, bowling, and arcade sessions.',
    icon: Ticket,
    accent: 'text-[var(--zapp-cyan)] border-[var(--zapp-cyan)]/50 bg-[var(--zapp-cyan)]/15',
  },
  {
    id: 'reward',
    label: 'REWARD',
    caption: 'Earn points & bonuses',
    detail: 'Every recharge and attraction unlocks visible loyalty points and tier perks.',
    icon: Award,
    accent: 'text-[var(--zapp-yellow)] border-[var(--zapp-yellow)]/50 bg-[var(--zapp-yellow)]/15',
  },
  {
    id: 'engage',
    label: 'ENGAGE',
    caption: 'Stay connected',
    detail: 'Timely birthday reminders, weekend offers, and new-ride updates arrive directly.',
    icon: Bell,
    accent: 'text-[var(--zapp-purple-bright)] border-[var(--zapp-purple)]/60 bg-[var(--zapp-purple)]/20',
  },
  {
    id: 'refer',
    label: 'REFER',
    caption: 'Bring the squad',
    detail: 'Happy guests share referral passes with classmates, colleagues, and families.',
    icon: Share2,
    accent: 'text-[var(--zapp-orange)] border-[var(--zapp-orange)]/55 bg-[var(--zapp-orange)]/15',
  },
  {
    id: 'revisit',
    label: 'REVISIT',
    caption: 'Book the next day out',
    detail: 'One-tap pass or party booking brings the group back — restarting the flywheel.',
    icon: CalendarPlus,
    accent: 'text-emerald-300 border-emerald-400/50 bg-emerald-400/15',
  },
];

/**
 * Chapter 03: Contrasts the current linear visit path against a connected
 * ZAPP Digital Ecosystem and visualizes the 5-stage retention loop.
 */
export function RepeatVisitSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const activeStage = CYCLE_STAGES[activeStageIdx];

  return (
    <SectionWrapper
      id="repeat-visit-opportunity"
      chapterNumber="03"
      surface="charcoal"
      ambientGlow="cyan"
    >
      <div className="flex flex-col gap-10 sm:gap-12">
        <SectionHeading
          chapterNumber="03"
          eyebrow="The Repeat Visit Opportunity"
          title="From Single Visits to"
          highlight="Compounding Loyalty."
          description="When the guest experience extends beyond the physical exit, every visit creates natural momentum for the next one."
          accentColor="cyan"
        />

        {/* Visual Comparison: Linear vs Connected Ecosystem */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* LEFT SIDE */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -14 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between gap-5 rounded-[var(--radius-lg)] border border-white/10 bg-[#0d0e1c] p-5 sm:p-7"
          >
            <div className="flex flex-col gap-2">
              <span className="w-fit rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                Linear Path
              </span>
              <h3 className="text-xl font-bold text-white/90 sm:text-2xl">
                Without a Connected Engagement Journey
              </h3>
            </div>

            <ul className="flex flex-col gap-3">
              {WITHOUT_ITEMS.map((point, index) => (
                <li
                  key={point}
                  className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3"
                >
                  <span
                    className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/10 text-[var(--color-text-muted)]"
                    aria-hidden="true"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </span>
                  <span
                    className={[
                      'text-sm sm:text-[15px]',
                      index >= 3 ? 'text-[var(--color-text-muted)]' : 'text-[var(--color-text-secondary)]',
                    ].join(' ')}
                  >
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* RIGHT SIDE */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 14 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col justify-between gap-5 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--zapp-purple)]/60 bg-gradient-to-br from-[#19123b] via-[#13152d] to-[#0f172e] p-5 shadow-[var(--shadow-glow-purple)] sm:p-7"
          >
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[var(--zapp-purple)] via-[var(--zapp-orange)] to-[var(--zapp-yellow)]"
              aria-hidden="true"
            />

            <div className="flex flex-col gap-2">
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[var(--zapp-yellow)]/40 bg-[var(--zapp-yellow)]/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--zapp-yellow)]">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                Connected Flywheel
              </span>
              <h3 className="text-xl font-bold text-white sm:text-2xl">
                With the ZAPP Digital Ecosystem
              </h3>
            </div>

            <ul className="flex flex-col gap-2.5">
              {WITH_ITEMS.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 rounded-xl border border-[var(--zapp-purple)]/25 bg-white/[0.04] px-4 py-2.5"
                >
                  <span
                    className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--zapp-orange)]/20 text-[var(--zapp-orange)]"
                    aria-hidden="true"
                  >
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-sm font-medium text-white sm:text-[15px]">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Looping Visual Cycle: VISIT -> REWARD -> ENGAGE -> REFER -> REVISIT */}
        <div className="rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[#090a1a] p-5 sm:p-8">
          <div className="flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <RefreshCw
                  className="h-4 w-4 text-[var(--zapp-orange)]"
                  aria-hidden="true"
                />
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--zapp-yellow)]">
                  The Connected Growth Loop
                </span>
              </div>
              <span className="font-mono text-xs text-[var(--color-text-muted)]">
                Tap any stage to inspect
              </span>
            </div>

            {/* 5-Stage Loop Track */}
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5 sm:gap-3">
              {CYCLE_STAGES.map((stage, idx) => {
                const Icon = stage.icon;
                const isSelected = idx === activeStageIdx;

                return (
                  <div
                    key={stage.id}
                    className={[
                      'relative flex items-center gap-2',
                      idx === CYCLE_STAGES.length - 1 ? 'col-span-2 sm:col-span-1' : '',
                    ].join(' ')}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveStageIdx(idx)}
                      aria-pressed={isSelected}
                      className={[
                        'flex min-h-24 w-full flex-col items-start justify-between gap-2 rounded-2xl border p-3.5 text-left transition-all cursor-pointer',
                        isSelected
                          ? 'border-[var(--zapp-orange)] bg-[#1b1838] shadow-[0_0_24px_-8px_rgba(255,107,26,0.55)]'
                          : 'border-white/10 bg-[var(--color-surface)] hover:border-white/25 hover:bg-[var(--color-surface-hover)]',
                      ].join(' ')}
                    >
                      <div className="flex w-full items-center justify-between">
                        <span
                          className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border ${stage.accent}`}
                          aria-hidden="true"
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="font-mono text-[10px] text-[var(--color-text-muted)]">
                          0{idx + 1}
                        </span>
                      </div>
                      <div>
                        <div className="font-mono text-xs font-bold tracking-wider text-white">
                          {stage.label}
                        </div>
                        <div className="text-[11px] text-[var(--color-text-secondary)]">
                          {stage.caption}
                        </div>
                      </div>
                    </button>

                    {idx < CYCLE_STAGES.length - 1 && (
                      <ArrowRight
                        className="hidden h-4 w-4 shrink-0 text-[var(--zapp-orange)]/70 sm:block"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                );
              })}
            </div>

            {/* Return Loop Indicator & Selected Stage Detail */}
            <div className="flex flex-col justify-between gap-4 rounded-xl border border-white/10 bg-[var(--color-surface)]/75 p-4 sm:flex-row sm:items-center sm:px-5">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-xs font-semibold text-[var(--zapp-orange)]">
                  {activeStage.label} · STAGE 0{activeStageIdx + 1} OF 05
                </span>
                <p className="text-sm text-[var(--color-text-secondary)] sm:text-base">
                  {activeStage.detail}
                </p>
              </div>

              <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[var(--zapp-purple)]/40 bg-[var(--zapp-purple)]/15 px-3.5 py-1.5 font-mono text-[11px] font-semibold text-white sm:self-center">
                <RefreshCw className="h-3.5 w-3.5 text-[var(--zapp-yellow)]" aria-hidden="true" />
                <span>REVISIT → VISIT</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

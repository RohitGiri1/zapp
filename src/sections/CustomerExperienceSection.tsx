import { motion, useReducedMotion } from 'framer-motion';
import {
  CheckCircle2,
  Compass,
  DoorOpen,
  Globe,
  HelpCircle,
  MapPin,
  Tag,
} from 'lucide-react';
import zappTrampolineImg from '../assets/zapp-trampoline.webp';
import { SectionWrapper } from '../components/layout/SectionWrapper';
import { ImagePanel } from '../components/ui/ImagePanel';
import { SectionHeading } from '../components/ui/SectionHeading';

interface JourneyStep {
  step: string;
  label: string;
  detail: string;
  icon: typeof Compass;
  isExit?: boolean;
}

const CURRENT_JOURNEY_STEPS: JourneyStep[] = [
  {
    step: '01',
    label: 'Customer discovers ZAPP',
    detail: 'Finds ZAPP through friends, social media, or local Ludhiana search.',
    icon: Compass,
  },
  {
    step: '02',
    label: 'Visits the website',
    detail: 'Lands on zappindia.in to explore what the park offers.',
    icon: Globe,
  },
  {
    step: '03',
    label: 'Checks attractions & prices',
    detail: 'Reviews trampoline, VR, bowling, arcade pricing, and booking options.',
    icon: Tag,
  },
  {
    step: '04',
    label: 'Visits the physical park',
    detail: 'Arrives at ZAPP Ludhiana, loads credits, and jumps into the fun.',
    icon: MapPin,
  },
  {
    step: '05',
    label: 'Completes their experience',
    detail: 'Enjoys rides, games, food, and group celebrations.',
    icon: CheckCircle2,
  },
  {
    step: '06',
    label: 'Customer leaves',
    detail: 'Steps out happy — yet the digital connection ends at the exit.',
    icon: DoorOpen,
    isExit: true,
  },
];

const LIFECYCLE_PHASES = [
  {
    phase: 'Before Visit',
    detail: 'Pre-booked passes, party planning, and instant wallet top-ups.',
    accent: 'border-[var(--zapp-cyan)]/40 bg-[var(--zapp-cyan)]/10 text-[var(--zapp-cyan)]',
  },
  {
    phase: 'During Visit',
    detail: 'QR check-in, live credit balance, and bonus game unlocks.',
    accent: 'border-[var(--zapp-purple)]/50 bg-[var(--zapp-purple)]/15 text-[var(--zapp-purple-bright)]',
  },
  {
    phase: 'After Visit',
    detail: 'Earned rewards, birthday reminders, and next-weekend invites.',
    accent: 'border-[var(--zapp-orange)]/45 bg-[var(--zapp-orange)]/12 text-[var(--zapp-orange)]',
  },
] as const;

/**
 * Chapter 01: Maps ZAPP India's existing 6-step visitor journey and frames
 * the strategic opportunity to connect Before, During, and After every visit.
 */
export function CustomerExperienceSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <SectionWrapper
      id="customer-experience-today"
      chapterNumber="01"
      surface="navy"
      ambientGlow="purple"
    >
      <div className="flex flex-col gap-10 sm:gap-12">
        <SectionHeading
          chapterNumber="01"
          eyebrow="The Customer Experience Today"
          title="Great Park Experience."
          highlight="Disconnected After Exit."
          description="ZAPP India already delivers a vibrant physical park and an active website with attractions, pricing, and booking entry points. The opportunity lies in keeping that connection alive once a guest walks out."
          accentColor="purple"
        />

        {/* Animated 6-step Customer Journey */}
        <div className="relative">
          <div
            className="pointer-events-none absolute left-5 top-6 bottom-6 w-px bg-gradient-to-b from-[var(--zapp-cyan)] via-[var(--zapp-purple)] to-[var(--zapp-orange)]/40 sm:hidden"
            aria-hidden="true"
          />

          <ol className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {CURRENT_JOURNEY_STEPS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.li
                  key={item.step}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.38,
                    delay: prefersReducedMotion ? 0 : idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={[
                    'relative flex items-start gap-3.5 rounded-[var(--radius-md)] border p-4 sm:p-5',
                    item.isExit
                      ? 'border-[var(--zapp-orange)]/55 bg-gradient-to-br from-[#231426] to-[#13152d]'
                      : 'border-[var(--color-border-subtle)] bg-[var(--color-surface)]',
                  ].join(' ')}
                >
                  <div
                    className={[
                      'relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border',
                      item.isExit
                        ? 'border-[var(--zapp-orange)]/60 bg-[var(--zapp-orange)]/20 text-[var(--zapp-orange)]'
                        : 'border-[var(--zapp-purple)]/40 bg-[var(--zapp-purple)]/15 text-[var(--zapp-purple-bright)]',
                    ].join(' ')}
                    aria-hidden="true"
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </div>

                  <div className="flex min-w-0 flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] font-semibold text-[var(--zapp-yellow)]">
                        STEP {item.step}
                      </span>
                      {item.isExit && (
                        <span className="rounded-full bg-[var(--zapp-orange)]/15 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--zapp-orange)]">
                          Drop-off Point
                        </span>
                      )}
                    </div>
                    <h3 className="text-base font-bold text-white">{item.label}</h3>
                    <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
                      {item.detail}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>

        {/* Business Question Spotlight + Connected Lifecycle */}
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-5 rounded-[var(--radius-lg)] border border-[var(--zapp-yellow)]/30 bg-gradient-to-br from-[#161736] via-[#121132] to-[#0d0e26] p-6 sm:p-8 lg:col-span-7">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--zapp-yellow)]/35 bg-[var(--zapp-yellow)]/10 px-3 py-1">
              <HelpCircle className="h-3.5 w-3.5 text-[var(--zapp-yellow)]" aria-hidden="true" />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--zapp-yellow)]">
                The Strategic Question
              </span>
            </div>

            <blockquote className="font-[family-name:var(--font-display)] text-2xl font-bold leading-tight text-white sm:text-3xl">
              “What brings that same customer back next weekend?”
            </blockquote>

            <p className="text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
              ZAPP already wins the hardest part — delivering thrilling memories inside the park. Connecting the moments{' '}
              <span className="font-semibold text-white">before, during, and after</span> every visit turns a great afternoon into an ongoing relationship.
            </p>

            <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-3">
              {LIFECYCLE_PHASES.map((item) => (
                <div
                  key={item.phase}
                  className="flex flex-col gap-1.5 rounded-xl border border-white/10 bg-[#070815]/60 p-3.5"
                >
                  <span
                    className={`w-fit rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${item.accent}`}
                  >
                    {item.phase}
                  </span>
                  <p className="text-xs leading-relaxed text-[var(--color-text-secondary)]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <ImagePanel
              src={zappTrampolineImg}
              alt="Families and young visitors jumping inside ZAPP Ludhiana trampoline arena"
              aspect="4/3"
              badge="Inside ZAPP Ludhiana"
              caption="Guests already love the park. Digital continuity keeps ZAPP top-of-mind after they head home."
              overlay="brand"
            />
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

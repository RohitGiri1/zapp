import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  Award,
  BadgePercent,
  CalendarCheck,
  PartyPopper,
  QrCode,
  Share2,
  Ticket,
  Wallet,
} from 'lucide-react';
import zappLogoLight from '../assets/zapp-logo-light.webp';
import zappVrPodImg from '../assets/zapp-vr-pod.jpg';
import { SectionWrapper } from '../components/layout/SectionWrapper';
import { Button } from '../components/ui/Button';
import { SectionHeading } from '../components/ui/SectionHeading';
import { useSmoothScroll } from '../hooks/useSmoothScroll';

interface FloatingFeature {
  label: string;
  icon: typeof Wallet;
  accent: string;
  desktopPos: string;
}

const FLOATING_FEATURES: FloatingFeature[] = [
  {
    label: 'Smart Wallet',
    icon: Wallet,
    accent: 'text-[var(--zapp-yellow)] border-[var(--zapp-yellow)]/40',
    desktopPos: 'lg:left-4 lg:top-10',
  },
  {
    label: 'Instant Booking',
    icon: CalendarCheck,
    accent: 'text-[var(--zapp-cyan)] border-[var(--zapp-cyan)]/45',
    desktopPos: 'lg:right-4 lg:top-8',
  },
  {
    label: 'Party Planner',
    icon: PartyPopper,
    accent: 'text-[var(--zapp-orange)] border-[var(--zapp-orange)]/45',
    desktopPos: 'lg:left-0 lg:top-44',
  },
  {
    label: 'Exclusive Rewards',
    icon: Award,
    accent: 'text-[var(--zapp-purple-bright)] border-[var(--zapp-purple)]/50',
    desktopPos: 'lg:right-0 lg:top-40',
  },
  {
    label: 'Referral Benefits',
    icon: Share2,
    accent: 'text-emerald-300 border-emerald-400/45',
    desktopPos: 'lg:left-6 lg:bottom-24',
  },
  {
    label: 'Personalized Offers',
    icon: BadgePercent,
    accent: 'text-[var(--zapp-yellow)] border-[var(--zapp-yellow)]/40',
    desktopPos: 'lg:right-6 lg:bottom-24',
  },
  {
    label: 'Digital Tickets',
    icon: Ticket,
    accent: 'text-[var(--zapp-orange)] border-[var(--zapp-orange)]/45',
    desktopPos: 'lg:left-1/2 lg:-bottom-4 lg:-translate-x-1/2',
  },
];

/**
 * Chapter 05: Cinematic transition into the ZAPP Mobile App vision, centering
 * a visual smartphone showcase surrounded by the 7 core digital capabilities.
 */
export function BigIdeaSection() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollToSection } = useSmoothScroll();

  return (
    <SectionWrapper
      id="the-big-idea"
      chapterNumber="05"
      surface="abyss"
      ambientGlow="purple"
    >
      <div className="flex flex-col items-center gap-10 sm:gap-14">
        <SectionHeading
          chapterNumber="05"
          eyebrow="The Big Idea"
          title="Introducing the Next Generation of"
          highlight="ZAPP."
          description="One application. Every experience. A stronger connection with every customer."
          align="center"
          accentColor="orange"
        />

        {/* Smartphone Showcase + Floating Feature Labels */}
        <div className="relative mx-auto flex w-full max-w-4xl flex-col items-center gap-8 lg:py-6">
          {/* Ambient radial halo behind phone */}
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-3xl sm:h-96 sm:w-96"
            style={{
              background:
                'radial-gradient(circle, rgba(142, 32, 202, 0.55) 0%, rgba(255, 107, 26, 0.25) 50%, transparent 75%)',
            }}
            aria-hidden="true"
          />

          {/* Centered Smartphone Visual Composition */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 22, scale: 0.97 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-[min(18.5rem,82vw)] rounded-[2.4rem] border-[3px] border-white/20 bg-[#080917] p-2.5 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.9),0_0_50px_-18px_rgba(142,32,202,0.5)]"
            aria-label="Preview illustration of the proposed ZAPP mobile application"
          >
            <div className="relative flex flex-col gap-3.5 overflow-hidden rounded-[1.9rem] border border-white/10 bg-gradient-to-b from-[#131533] via-[#0d0e26] to-[#080917] p-4">
              {/* Dynamic Island notch */}
              <div
                className="mx-auto h-4 w-20 rounded-full bg-black/80 ring-1 ring-white/10"
                aria-hidden="true"
              />

              {/* App Header */}
              <div className="flex items-center justify-between pt-1">
                <img
                  src={zappLogoLight}
                  alt="ZAPP"
                  width={84}
                  height={23}
                  loading="lazy"
                  className="h-5 w-auto object-contain"
                />
                <span className="rounded-full border border-[var(--zapp-yellow)]/40 bg-[var(--zapp-yellow)]/10 px-2.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-[var(--zapp-yellow)]">
                  Digital Pass
                </span>
              </div>

              {/* Digital ReFuel Card Preview */}
              <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#4c1873] via-[#8e20ca] to-[#ff6b1a] p-4 text-white shadow-lg">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="font-mono text-[9px] uppercase tracking-widest text-white/80">
                      ZAPP ReFuel Account
                    </span>
                    <div className="mt-1 text-base font-bold leading-tight">
                      Connected Member Pass
                    </div>
                  </div>
                  <div className="rounded-xl bg-white/15 p-2 backdrop-blur-sm">
                    <QrCode className="h-5 w-5 text-white" aria-hidden="true" />
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-1 border-t border-white/20 pt-2.5 font-mono text-[9px] text-white/90 sm:text-[10px]">
                  <span>WALLET · REWARDS · QR</span>
                  <span>iOS &amp; ANDROID</span>
                </div>
              </div>

              {/* Park Visual Card */}
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#141736]">
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={zappVrPodImg}
                    alt="ZAPP VR simulator experience"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080917]/90 via-transparent to-transparent" />
                  <span className="absolute bottom-2 left-3 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--zapp-yellow)]">
                    Trampoline · VR · Bowling · Parties
                  </span>
                </div>
                <div className="flex items-center justify-between px-3 py-2.5 text-xs text-[var(--color-text-secondary)]">
                  <span>Book Attractions &amp; Celebrations</span>
                  <span className="font-mono text-[10px] font-semibold text-[var(--zapp-orange)]">
                    LIVE HUB
                  </span>
                </div>
              </div>

              {/* Bottom App Dock Visual */}
              <div className="grid grid-cols-4 gap-2 rounded-2xl border border-white/10 bg-black/40 px-3 py-2.5 text-center">
                {[
                  { label: 'Pass', icon: QrCode },
                  { label: 'Book', icon: Ticket },
                  { label: 'Perks', icon: Award },
                  { label: 'Party', icon: PartyPopper },
                ].map((tab) => {
                  const TabIcon = tab.icon;
                  return (
                    <div key={tab.label} className="flex flex-col items-center gap-1">
                      <TabIcon className="h-3.5 w-3.5 text-[var(--color-text-secondary)]" aria-hidden="true" />
                      <span className="font-mono text-[9px] text-[var(--color-text-muted)]">
                        {tab.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* 7 Floating Feature Chips: responsive grid on mobile, orbital around phone on lg+ */}
          <div className="relative z-20 grid w-full grid-cols-2 gap-2.5 sm:grid-cols-3 lg:pointer-events-none lg:absolute lg:inset-0 lg:block">
            {FLOATING_FEATURES.map((feat, idx) => {
              const Icon = feat.icon;
              const isLast = idx === FLOATING_FEATURES.length - 1;

              return (
                <motion.div
                  key={feat.label}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.38,
                    delay: prefersReducedMotion ? 0 : idx * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={[
                    'pointer-events-auto flex items-center gap-2.5 rounded-full border bg-[#0d0e26]/95 px-3.5 py-2.5 shadow-xl backdrop-blur-md',
                    feat.accent,
                    isLast ? 'col-span-2 mx-auto w-fit sm:col-span-1 sm:w-auto' : '',
                    `lg:absolute ${feat.desktopPos}`,
                  ].join(' ')}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="text-xs font-semibold text-white sm:text-sm">
                    {feat.label}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Prominent CTA to Chapter 06 (Phase 3 Interactive Demo) */}
        <div className="flex flex-col items-center gap-3 pt-2 lg:pt-8">
          <Button
            variant="primary"
            size="lg"
            onClick={() => scrollToSection('experience-the-app')}
            rightIcon={<ArrowDown className="h-4 w-4" />}
          >
            Explore the ZAPP Experience
          </Button>
          <span className="font-mono text-xs text-[var(--color-text-muted)]">
            Next: Interactive App Demonstration (Phase 3)
          </span>
        </div>
      </div>
    </SectionWrapper>
  );
}

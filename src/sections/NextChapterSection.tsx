import { motion, useReducedMotion } from 'framer-motion';
import {
  Award,
  Bell,
  Bot,
  Building2,
  CalendarCheck,
  Check,
  CreditCard,
  Database,
  Layers,
  MessageSquareHeart,
  QrCode,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import zappLogoLight from '../assets/zapp-logo-light.webp';
import zappTrampolineImg from '../assets/zapp-trampoline.webp';
import { WhatsAppIcon } from '../components/contact/WhatsAppIcon';
import { SectionWrapper } from '../components/layout/SectionWrapper';
import { SectionHeading } from '../components/ui/SectionHeading';
import { useContactModal } from '../context/ContactModalContext';
import {
  BUSINESS_OPPORTUNITIES,
  ECOSYSTEM_LAYERS,
  PROPOSED_ROADMAP,
  TECH_FOUNDATION,
} from '../data/roadmapData';

const FLOATING_BADGES = [
  { label: 'Customer rewards', icon: Award, desktopPos: 'lg:left-0 lg:top-8' },
  { label: 'Digital bookings', icon: CalendarCheck, desktopPos: 'lg:right-0 lg:top-8' },
  { label: 'Smart wallet', icon: Wallet, desktopPos: 'lg:-left-2 lg:top-36' },
  { label: 'AI insights', icon: Sparkles, desktopPos: 'lg:-right-2 lg:top-36' },
  { label: 'Multiple locations', icon: Building2, desktopPos: 'lg:left-2 lg:bottom-10' },
  { label: 'Customer engagement', icon: MessageSquareHeart, desktopPos: 'lg:right-2 lg:bottom-10' },
];

const LAYER_STYLES = {
  orange: 'border-[var(--zapp-orange)]/50 bg-[#18142b]',
  purple: 'border-[var(--zapp-purple)]/55 bg-[#171235]',
  cyan: 'border-[var(--zapp-cyan)]/50 bg-[#101933]',
} as const;

const TECH_ICONS = [
  <Smartphone className="h-4.5 w-4.5" key="mob" />,
  <Server className="h-4.5 w-4.5" key="srv" />,
  <Database className="h-4.5 w-4.5" key="db" />,
  <Bell className="h-4.5 w-4.5" key="ntf" />,
  <CreditCard className="h-4.5 w-4.5" key="pay" />,
  <TrendingUp className="h-4.5 w-4.5" key="ana" />,
  <Bot className="h-4.5 w-4.5" key="ai" />,
  <ShieldCheck className="h-4.5 w-4.5" key="sec" />,
];

/**
 * Chapter 08: The Final Chapter — Vision synthesis, complete digital ecosystem,
 * proposed implementation roadmap, technology direction, and Contact the Engineer CTA.
 */
export function NextChapterSection() {
  const prefersReducedMotion = useReducedMotion();
  const { openContactModal } = useContactModal();

  return (
    <SectionWrapper
      id="the-next-chapter"
      chapterNumber="08"
      surface="navy"
      ambientGlow="purple"
    >
      <div className="flex flex-col gap-16 sm:gap-20">
        {/* 1. FINAL CHAPTER HERO */}
        <div className="relative overflow-hidden rounded-[var(--radius-lg)] border border-white/12 bg-[#070815] p-6 sm:p-10 lg:p-12">
          <img
            src={zappTrampolineImg}
            alt=""
            loading="lazy"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#070815]/95 via-[#121147]/80 to-[#070815]/95"
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="flex flex-col items-start gap-4 lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--zapp-yellow)]/40 bg-[#0d0e26]/90 px-3.5 py-1.5">
                <Sparkles className="h-3.5 w-3.5 text-[var(--zapp-yellow)]" aria-hidden="true" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--zapp-yellow)]">
                  08 · The Road Ahead
                </span>
              </div>

              <h2 className="font-[family-name:var(--font-display)] text-[length:var(--text-section)] font-bold leading-[1.08] text-white">
                THE NEXT CHAPTER OF{' '}
                <span className="bg-gradient-to-r from-[var(--zapp-orange)] to-[var(--zapp-yellow)] bg-clip-text text-transparent">
                  ZAPP STARTS HERE.
                </span>
              </h2>

              <p className="text-lg font-semibold text-white/95 sm:text-xl">
                Let&apos;s Turn This Vision Into a Real Business Advantage.
              </p>

              <p className="max-w-[54ch] text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
                ZAPP already has the experiences people love. The next opportunity is to connect those experiences with technology, customer intelligence and a stronger digital relationship.
              </p>
            </div>

            {/* Subtle Smartphone Mockup + 6 Floating Capability Badges */}
            <div className="relative flex flex-col items-center gap-5 lg:col-span-6 lg:py-4">
              <div className="relative z-10 w-[min(14.5rem,72vw)] rounded-[2rem] border-2 border-white/20 bg-[#080917] p-2 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.9),0_0_45px_-16px_rgba(255,107,26,0.45)]">
                <div className="flex flex-col gap-3 rounded-[1.5rem] border border-white/10 bg-gradient-to-b from-[#161538] to-[#0b0d1f] p-3.5">
                  <div className="flex items-center justify-between">
                    <img
                      src={zappLogoLight}
                      alt="ZAPP"
                      width={72}
                      height={20}
                      loading="lazy"
                      className="h-4.5 w-auto object-contain"
                    />
                    <QrCode className="h-4 w-4 text-[var(--zapp-yellow)]" aria-hidden="true" />
                  </div>
                  <div className="rounded-xl bg-gradient-to-r from-[var(--zapp-purple)] to-[var(--zapp-orange)] p-3 text-white">
                    <div className="font-mono text-[9px] uppercase tracking-wider text-white/80">
                      Connected Platform
                    </div>
                    <div className="mt-0.5 text-xs font-bold">ZAPP Digital Pass</div>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 text-[10px] text-[var(--color-text-secondary)]">
                    <div className="rounded-lg bg-white/5 px-2 py-1.5 font-semibold">Wallet</div>
                    <div className="rounded-lg bg-white/5 px-2 py-1.5 font-semibold">Bookings</div>
                    <div className="rounded-lg bg-white/5 px-2 py-1.5 font-semibold">Rewards</div>
                    <div className="rounded-lg bg-white/5 px-2 py-1.5 font-semibold">Parties</div>
                  </div>
                </div>
              </div>

              <div className="grid w-full grid-cols-2 gap-2 sm:grid-cols-3 lg:pointer-events-none lg:absolute lg:inset-0 lg:block">
                {FLOATING_BADGES.map((badge, idx) => {
                  const Icon = badge.icon;
                  return (
                    <motion.div
                      key={badge.label}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{ duration: 0.35, delay: prefersReducedMotion ? 0 : idx * 0.05 }}
                      className={[
                        'flex items-center gap-2 rounded-full border border-white/15 bg-[#0d0e26]/95 px-3 py-1.5 text-xs font-semibold text-white shadow-lg backdrop-blur-md',
                        `lg:absolute ${badge.desktopPos}`,
                      ].join(' ')}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0 text-[var(--zapp-yellow)]" aria-hidden="true" />
                      <span>{badge.label}</span>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* 2. COMPLETE DIGITAL ECOSYSTEM */}
        <div className="flex flex-col gap-8">
          <SectionHeading
            eyebrow="Unified Architecture"
            title="The Complete ZAPP"
            highlight="Digital Ecosystem."
            description="Three interconnected layers working together so every park visit fuels customer loyalty and smarter owner decisions."
            align="center"
            accentColor="orange"
          />

          {/* Central Hub Badge */}
          <div className="relative flex flex-col items-center gap-5">
            <div className="relative z-10 inline-flex items-center gap-2.5 rounded-full border border-[var(--zapp-orange)]/60 bg-gradient-to-r from-[#28133d] via-[#1c1538] to-[#2c1623] px-6 py-3 shadow-[0_0_40px_-10px_rgba(255,107,26,0.55)]">
              <Layers className="h-5 w-5 text-[var(--zapp-yellow)]" aria-hidden="true" />
              <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-white sm:text-sm">
                ZAPP DIGITAL ECOSYSTEM
              </span>
            </div>

            {/* Subtle Glowing Connection Beam */}
            <div
              className="hidden h-6 w-2/3 border-x border-t border-[var(--zapp-purple)]/45 rounded-t-2xl lg:block"
              aria-hidden="true"
            />

            <div className="grid w-full grid-cols-1 gap-4 lg:grid-cols-3">
              {ECOSYSTEM_LAYERS.map((layer) => (
                <div
                  key={layer.id}
                  className={`flex flex-col gap-4 rounded-[var(--radius-lg)] border p-5 sm:p-6 ${LAYER_STYLES[layer.accent]}`}
                >
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <span className="font-mono text-xs font-bold tracking-[0.12em] text-[var(--zapp-yellow)]">
                      {layer.title}
                    </span>
                    <span className="h-2 w-2 rounded-full bg-[var(--zapp-orange)]" aria-hidden="true" />
                  </div>

                  <ul className="flex flex-col gap-2">
                    {layer.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-sm font-medium text-white/95"
                      >
                        <Check
                          className="h-4 w-4 shrink-0 text-[var(--zapp-orange)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 3. PROPOSED IMPLEMENTATION ROADMAP */}
        <div className="flex flex-col gap-8">
          <SectionHeading
            eyebrow="Proposed Project Stages"
            title="Proposed Implementation"
            highlight="Roadmap."
            description="A structured, stage-by-stage development sequence. These are proposed project stages subject to discovery and stakeholder alignment — not fixed dates or commitments."
            accentColor="cyan"
          />

          <div className="relative">
            {/* Desktop horizontal connector */}
            <div
              className="pointer-events-none absolute left-6 right-6 top-6 hidden h-0.5 bg-gradient-to-r from-[var(--zapp-cyan)] via-[var(--zapp-purple)] to-[var(--zapp-orange)] lg:block"
              aria-hidden="true"
            />

            <ol className="grid grid-cols-1 gap-4 lg:grid-cols-5">
              {PROPOSED_ROADMAP.map((step, idx) => (
                <motion.li
                  key={step.stage}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.35, delay: prefersReducedMotion ? 0 : idx * 0.05 }}
                  className="relative flex flex-col gap-3 rounded-[var(--radius-md)] border border-white/10 bg-[#0d0e26] p-4 sm:p-5 lg:pt-10"
                >
                  <div className="flex items-center justify-between lg:absolute lg:left-5 lg:top-3">
                    <span className="inline-flex items-center rounded-full border border-[var(--zapp-orange)]/60 bg-[#070815] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--zapp-yellow)]">
                      {step.stage}
                    </span>
                  </div>

                  <h3 className="text-base font-bold leading-snug text-white">{step.title}</h3>

                  <ul className="flex flex-col gap-1.5">
                    {step.items.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[var(--color-text-secondary)]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--zapp-cyan)]" aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>

        {/* 4. PROPOSED TECHNOLOGY FOUNDATION */}
        <div className="flex flex-col gap-8">
          <SectionHeading
            eyebrow="Proposed Technical Direction"
            title="Modern Technology"
            highlight="Foundation."
            description="Proposed architecture designed for reliability, mobile speed, security, and future multi-location scale."
            accentColor="purple"
          />

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {TECH_FOUNDATION.map((tech, idx) => (
              <div
                key={tech.layer}
                className="flex flex-col gap-2.5 rounded-[var(--radius-md)] border border-white/10 bg-[#0b0d1f] p-4 sm:p-5"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--zapp-purple)]/40 bg-[var(--zapp-purple)]/15 text-[var(--zapp-yellow)]">
                    {TECH_ICONS[idx % TECH_ICONS.length]}
                  </span>
                  <span className="font-mono text-[11px] font-bold tracking-wider text-[var(--zapp-orange)]">
                    {tech.layer}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[var(--color-text-secondary)] sm:text-sm">
                  {tech.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 5. THE BUSINESS OPPORTUNITY */}
        <div className="flex flex-col gap-8 rounded-[var(--radius-lg)] border border-white/10 bg-[#080917] p-6 sm:p-9">
          <SectionHeading
            eyebrow="The Business Opportunity"
            title="MORE THAN AN APP."
            highlight="A NEW WAY TO GROW."
            accentColor="yellow"
          />

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
            {BUSINESS_OPPORTUNITIES.map((opp) => (
              <div
                key={opp.number}
                className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-[#12142d] p-4"
              >
                <span className="font-mono text-xs font-bold text-[var(--zapp-yellow)]">
                  {opp.number}
                </span>
                <h3 className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-white">
                  {opp.title}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--color-text-secondary)]">
                  {opp.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 6. PRIMARY CALL TO ACTION: CONTACT THE ENGINEER */}
        <div className="relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--zapp-orange)]/55 bg-gradient-to-br from-[#28133e] via-[#151538] to-[#231426] p-7 text-center shadow-[0_24px_60px_-20px_rgba(255,107,26,0.45)] sm:p-12">
          <div className="mx-auto flex max-w-2xl flex-col items-center gap-4">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--zapp-yellow)]">
              Let&apos;s Discuss ZAPP&apos;s Next Phase
            </span>
            <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold leading-tight text-white sm:text-4xl">
              Ready to Explore How This Works for{' '}
              <span className="text-[var(--zapp-orange)]">ZAPP India?</span>
            </h3>
            <p className="max-w-[50ch] text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
              Have questions or want to discuss how this can work for ZAPP? Let&apos;s connect directly.
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={openContactModal}
                className="inline-flex min-h-13 items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[var(--zapp-orange)] via-[#ff7b24] to-[#ff922e] px-7 py-3.5 text-sm font-bold tracking-wide text-white shadow-[var(--shadow-glow-orange)] transition-transform hover:-translate-y-0.5 sm:text-base cursor-pointer"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>CONTACT THE ENGINEER</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

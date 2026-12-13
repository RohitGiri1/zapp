import {
  ArrowRight,
  Award,
  BadgePercent,
  CreditCard,
  Gift,
  History,
  Info,
  QrCode,
  Smartphone,
  Wallet,
} from 'lucide-react';
import zappVrArenaImg from '../assets/zapp-vr-arena.webp';
import { SectionWrapper } from '../components/layout/SectionWrapper';
import { ImagePanel } from '../components/ui/ImagePanel';
import { SectionHeading } from '../components/ui/SectionHeading';
import { ZAPP_BRAND } from '../data/brand';

const PROPOSED_CAPABILITIES = [
  {
    title: 'Digital Account & Wallet Balance',
    detail: 'View available play credits anytime right from a guest’s smartphone.',
    icon: Wallet,
  },
  {
    title: 'Online Recharge',
    detail: 'Top up before arriving at the park or between attractions in seconds.',
    icon: CreditCard,
  },
  {
    title: 'Recharge Bonus Visibility',
    detail: 'Clearly highlight extra play value and tier bonuses during recharge.',
    icon: Gift,
  },
  {
    title: 'Transaction History',
    detail: 'Transparent record of top-ups, game spends, and family passes.',
    icon: History,
  },
  {
    title: 'QR-Based Customer Identification',
    detail: 'Fast counter or zone verification using a personal digital QR pass.',
    icon: QrCode,
  },
  {
    title: 'Loyalty & Reward Tracking',
    detail: 'Track earned points and unlockable perks across visits.',
    icon: Award,
  },
  {
    title: 'Digital Offers & Promotions',
    detail: 'Targeted app-exclusive bundles and seasonal celebration deals.',
    icon: BadgePercent,
  },
];

/**
 * Chapter 04: Positions the ZAPP mobile ecosystem as a natural digital
 * evolution of ZAPP's existing ReFuel Card and recharge model.
 */
export function CardToDigitalSection() {
  return (
    <SectionWrapper
      id="physical-to-digital"
      chapterNumber="04"
      surface="navy"
      ambientGlow="purple"
    >
      <div className="flex flex-col gap-10 sm:gap-12">
        <SectionHeading
          chapterNumber="04"
          eyebrow="From Physical Card to Digital Experience"
          title="Your Existing ZAPP Card."
          highlight="Reimagined for the Digital Era."
          description={`ZAPP already operates a familiar ${ZAPP_BRAND.rechargeCardName} and recharge model. Extending that foundation into iOS and Android turns every physical cardholder into a connected digital member.`}
          accentColor="yellow"
        />

        {/* Current -> Proposed Transition Bridge */}
        <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-11">
          <div className="flex flex-col justify-between gap-4 rounded-[var(--radius-lg)] border border-white/12 bg-[#0b0d1f] p-5 sm:p-6 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                Current Experience
              </span>
              <CreditCard className="h-5 w-5 text-[var(--zapp-cyan)]" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-lg font-bold text-white sm:text-xl">
                Physical ZAPP Card &amp; Existing Recharge Model
              </h3>
              <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
                Guests use a physical ZAPP card for game credits and recharge offers during their park visit in Ludhiana.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center py-1 lg:col-span-1">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--zapp-orange)]/50 bg-[var(--zapp-orange)]/15 text-[var(--zapp-orange)]">
              <ArrowRight className="h-5 w-5 rotate-90 lg:rotate-0" aria-hidden="true" />
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-[var(--radius-lg)] border border-[var(--zapp-orange)]/55 bg-gradient-to-br from-[#231438] via-[#151634] to-[#0f142c] p-5 shadow-[var(--shadow-glow-orange)] sm:p-6 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--zapp-yellow)]">
                Proposed Experience
              </span>
              <Smartphone className="h-5 w-5 text-[var(--zapp-yellow)]" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-lg font-bold text-white sm:text-xl">
                Connected Digital Account on Android &amp; iOS
              </h3>
              <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
                A unified mobile wallet, digital pass, and loyalty profile that keeps ZAPP’s recharge ecosystem in every guest’s pocket.
              </p>
            </div>
          </div>
        </div>

        {/* 7 Proposed Benefits + Authentic Park Visual */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-8">
            {PROPOSED_CAPABILITIES.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.title}
                  className={[
                    'flex items-start gap-3.5 rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-surface)] p-4',
                    idx === PROPOSED_CAPABILITIES.length - 1 ? 'sm:col-span-2' : '',
                  ].join(' ')}
                >
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--zapp-purple)]/40 bg-[var(--zapp-purple)]/15 text-[var(--zapp-yellow)]"
                    aria-hidden="true"
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <h4 className="text-sm font-bold text-white sm:text-base">
                      {cap.title}
                    </h4>
                    <p className="text-xs leading-relaxed text-[var(--color-text-secondary)] sm:text-sm">
                      {cap.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-col gap-4 lg:col-span-4">
            <ImagePanel
              src={zappVrArenaImg}
              alt="Guests enjoying multiplayer VR simulator ride at ZAPP India"
              aspect="4/3"
              badge="Card-Powered Play"
              caption="Seamless digital top-ups keep families playing longer across VR, arcade, and trampoline zones."
              overlay="brand"
            />

            <div className="flex items-start gap-3 rounded-[var(--radius-md)] border border-[var(--zapp-cyan)]/35 bg-[var(--zapp-cyan)]/10 p-4">
              <Info className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[var(--zapp-cyan)]" aria-hidden="true" />
              <p className="text-xs leading-relaxed text-[var(--color-text-secondary)]">
                <strong className="text-white">Modernization Note:</strong> Presented as a proposed integration and modernization opportunity; compatibility with ZAPP’s existing card hardware and POS system will be verified during technical discovery.
              </p>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

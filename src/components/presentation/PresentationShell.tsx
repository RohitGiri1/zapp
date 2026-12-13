import { useMemo, useState, type ReactNode } from 'react';
import { MotionConfig } from 'framer-motion';
import { ArrowUp, Smartphone } from 'lucide-react';
import zappLogoLight from '../../assets/zapp-logo-light.webp';
import { ContactModalContext } from '../../context/ContactModalContext';
import { HERO_SECTION_ID, PROPOSAL_CHAPTERS } from '../../data/proposal';
import { useActiveChapter } from '../../hooks/useActiveChapter';
import { useMobileExperienceProtection } from '../../hooks/useMobileExperienceProtection';
import { useSmoothScroll } from '../../hooks/useSmoothScroll';
import { ContactEngineerModal } from '../contact/ContactEngineerModal';
import { WhatsAppIcon } from '../contact/WhatsAppIcon';
import { ChapterDrawer } from '../navigation/ChapterDrawer';
import { PresentationHeader } from '../navigation/PresentationHeader';
import { ScrollProgressBar } from '../navigation/ScrollProgressBar';
import { ChapterProgressRail } from './ChapterProgressRail';
import { MobileProtectionOverlay } from './MobileProtectionOverlay';

export interface PresentationShellProps {
  children: ReactNode;
}

const DRAWER_ID = 'zapp-chapter-drawer';

/**
 * Top-level interactive presentation frame coordinating reduced motion,
 * skip link, progress bar, header, modal chapter drawer, contact modal, and footer.
 */
export function PresentationShell({ children }: PresentationShellProps) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const activeSectionId = useActiveChapter();
  const { scrollToSection } = useSmoothScroll();
  const { showMobileProtection, dismissMobileProtection } =
    useMobileExperienceProtection();

  const contactCtx = useMemo(
    () => ({ openContactModal: () => setIsContactOpen(true) }),
    []
  );

  return (
    <MotionConfig reducedMotion="user">
      <ContactModalContext.Provider value={contactCtx}>
        <div className="relative flex min-h-[100dvh] flex-col bg-[var(--color-canvas)] text-[var(--color-text-primary)]">
          <a
            href="#main-content"
            className="visually-hidden fixed left-3 top-3 z-[60] rounded-full bg-[var(--zapp-yellow)] px-4 py-2 text-sm font-bold text-[#070815] shadow-lg"
          >
            Skip to presentation content
          </a>

          <ScrollProgressBar />

          <PresentationHeader
            activeSectionId={activeSectionId}
            isDrawerOpen={isDrawerOpen}
            drawerId={DRAWER_ID}
            onOpenDrawer={() => setIsDrawerOpen(true)}
            onNavigate={scrollToSection}
          />

          <ChapterDrawer
            id={DRAWER_ID}
            isOpen={isDrawerOpen}
            activeSectionId={activeSectionId}
            onClose={() => setIsDrawerOpen(false)}
            onSelectSection={scrollToSection}
          />

          <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>

          <ChapterProgressRail
            activeSectionId={activeSectionId}
            onNavigate={scrollToSection}
            onOpenDrawer={() => setIsDrawerOpen(true)}
          />

          <ContactEngineerModal
            isOpen={isContactOpen}
            onClose={() => setIsContactOpen(false)}
          />

          <MobileProtectionOverlay
            isOpen={showMobileProtection}
            onContinueAnyway={dismissMobileProtection}
          />

          <footer className="border-t border-white/[0.08] bg-[#050610] pb-24 pt-12 lg:pb-12">
            <div className="mx-auto flex max-w-6xl flex-col gap-10 px-[var(--container-px)]">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
                {/* Brand Summary */}
                <div className="flex flex-col gap-3 md:col-span-5">
                  <div className="flex items-center gap-3">
                    <img
                      src={zappLogoLight}
                      alt="ZAPP India"
                      width={112}
                      height={30}
                      loading="lazy"
                      className="h-7 w-auto object-contain"
                    />
                  </div>
                  <div>
                    <div className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--zapp-yellow)]">
                      ZAPP INDIA
                    </div>
                    <div className="text-sm font-semibold text-white">
                      Digital Growth &amp; Customer Engagement Proposal
                    </div>
                  </div>
                  <p className="max-w-[42ch] text-xs leading-relaxed text-[var(--color-text-secondary)] sm:text-sm">
                    “Prepared with a vision to make every ZAPP experience more connected, rewarding and scalable.”
                  </p>
                </div>

                {/* Proposal Navigation */}
                <div className="flex flex-col gap-3 md:col-span-4">
                  <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                    Proposal Navigation
                  </div>
                  <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                    {PROPOSAL_CHAPTERS.map((ch) => (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => scrollToSection(ch.id)}
                        className="truncate text-left text-xs text-[var(--color-text-secondary)] transition-colors hover:text-white cursor-pointer py-1"
                      >
                        <span className="font-mono text-[var(--zapp-orange)]">{ch.number}</span> ·{' '}
                        {ch.shortTitle}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="flex flex-col gap-2.5 md:col-span-3">
                  <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                    Quick Actions
                  </div>
                  <button
                    type="button"
                    onClick={() => scrollToSection(HERO_SECTION_ID)}
                    className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-white/25 cursor-pointer"
                  >
                    <ArrowUp className="h-3.5 w-3.5 text-[var(--zapp-cyan)]" aria-hidden="true" />
                    <span>Back to beginning</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToSection('experience-the-app')}
                    className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-white/25 cursor-pointer"
                  >
                    <Smartphone className="h-3.5 w-3.5 text-[var(--zapp-purple-bright)]" aria-hidden="true" />
                    <span>Explore the app demo</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsContactOpen(true)}
                    className="inline-flex min-h-10 items-center gap-2 rounded-full bg-gradient-to-r from-[var(--zapp-orange)] to-[#ff8c2e] px-4 py-2 text-xs font-bold text-white shadow-md transition-opacity hover:opacity-95 cursor-pointer"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5" />
                    <span>Contact the Engineer</span>
                  </button>
                </div>
              </div>

              <div className="border-t border-white/[0.07] pt-6 text-center sm:text-left">
                <p className="text-[11px] leading-relaxed text-[var(--color-text-muted)]">
                  Concept proposal. All proposed functionality, integrations and timelines are subject to technical discovery and business approval.
                </p>
              </div>
            </div>
          </footer>
        </div>
      </ContactModalContext.Provider>
    </MotionConfig>
  );
}

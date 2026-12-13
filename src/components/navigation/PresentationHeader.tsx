import { Layers, Menu } from 'lucide-react';
import zappLogoLight from '../../assets/zapp-logo-light.webp';
import { useContactModal } from '../../context/ContactModalContext';
import { HERO_SECTION_ID, PROPOSAL_CHAPTERS } from '../../data/proposal';
import { WhatsAppIcon } from '../contact/WhatsAppIcon';

export interface PresentationHeaderProps {
  activeSectionId: string;
  isDrawerOpen: boolean;
  drawerId: string;
  onOpenDrawer: () => void;
  onNavigate: (sectionId: string) => void;
}

/**
 * Compact sticky presentation header built for 360px+ mobile viewports
 * with active chapter readout, direct engineer contact, and chapter drawer trigger.
 */
export function PresentationHeader({
  activeSectionId,
  isDrawerOpen,
  drawerId,
  onOpenDrawer,
  onNavigate,
}: PresentationHeaderProps) {
  const { openContactModal } = useContactModal();
  const activeChapter = PROPOSAL_CHAPTERS.find((c) => c.id === activeSectionId);
  const currentLabel = activeChapter
    ? `${activeChapter.number} · ${activeChapter.shortTitle}`
    : '00 · Proposal Cover';

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#070815]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-[var(--container-px)]">
        <a
          href={`#${HERO_SECTION_ID}`}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(HERO_SECTION_ID);
          }}
          className="inline-flex min-h-11 items-center gap-2.5 rounded-lg py-1 pr-2 transition-opacity hover:opacity-90"
          aria-label="ZAPP India Digital Proposal — Jump to Cover"
        >
          <img
            src={zappLogoLight}
            alt="ZAPP India"
            width={118}
            height={32}
            className="h-7 w-auto object-contain sm:h-8"
          />
          <span className="hidden rounded-md border border-[var(--zapp-purple)]/40 bg-[var(--zapp-purple)]/15 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--color-text-secondary)] sm:inline-block">
            Proposal
          </span>
        </a>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenDrawer}
            className="hidden min-h-10 items-center gap-2 rounded-full border border-white/12 bg-[var(--color-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--color-text-secondary)] transition-colors hover:border-white/25 hover:text-white md:inline-flex cursor-pointer"
            aria-label={`Current chapter: ${currentLabel}. Open chapter navigation`}
          >
            <Layers className="h-3.5 w-3.5 text-[var(--zapp-orange)]" aria-hidden="true" />
            <span className="font-mono">{currentLabel}</span>
          </button>

          <button
            type="button"
            onClick={openContactModal}
            aria-label="Contact the Engineer on WhatsApp"
            className="hidden min-h-11 items-center gap-1.5 rounded-full bg-gradient-to-r from-[var(--zapp-orange)] to-[#ff8c2e] px-3.5 py-2 text-xs font-bold text-white shadow-md transition-opacity hover:opacity-95 sm:inline-flex cursor-pointer"
          >
            <WhatsAppIcon className="h-3.5 w-3.5" />
            <span>Contact</span>
          </button>

          <button
            type="button"
            onClick={onOpenDrawer}
            aria-label="Open chapter navigation"
            aria-expanded={isDrawerOpen}
            aria-controls={drawerId}
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-white/15 bg-[var(--color-surface)] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-[var(--zapp-orange)]/70 hover:bg-[var(--color-surface-hover)] sm:text-sm cursor-pointer"
          >
            <Menu className="h-4 w-4 text-[var(--zapp-yellow)]" aria-hidden="true" />
            <span>Chapters</span>
          </button>
        </div>
      </div>
    </header>
  );
}

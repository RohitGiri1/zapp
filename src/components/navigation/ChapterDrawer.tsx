import { useEffect, useRef } from 'react';
import { ArrowUpRight, MapPin, Sparkles, X } from 'lucide-react';
import zappLogoLight from '../../assets/zapp-logo-light.webp';
import { useContactModal } from '../../context/ContactModalContext';
import { ZAPP_BRAND } from '../../data/brand';
import { HERO_SECTION_ID, PROPOSAL_CHAPTERS } from '../../data/proposal';
import { WhatsAppIcon } from '../contact/WhatsAppIcon';

export interface ChapterDrawerProps {
  id: string;
  isOpen: boolean;
  activeSectionId: string;
  onClose: () => void;
  onSelectSection: (sectionId: string) => void;
}

/**
 * Top-layer modal navigation drawer using native <dialog> for focus trapping,
 * Escape dismissal, inert background handling, and mobile-first touch targets.
 */
export function ChapterDrawer({
  id,
  isOpen,
  activeSectionId,
  onClose,
  onSelectSection,
}: ChapterDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const { openContactModal } = useContactModal();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const handleSelect = (sectionId: string) => {
    onClose();
    // Defer scroll slightly so top-layer dialog closes cleanly before scroll
    window.requestAnimationFrame(() => {
      onSelectSection(sectionId);
    });
  };

  return (
    <dialog
      ref={dialogRef}
      id={id}
      aria-label="Proposal Chapter Navigation"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
          onClose();
        }
      }}
      className="zapp-drawer-dialog"
    >
      <div className="flex h-full w-full justify-end">
        <nav
          ref={panelRef}
          aria-label="Presentation Chapters"
          className="zapp-drawer-panel flex h-[100svh] w-[min(25rem,88dvw)] flex-col border-l border-white/12 bg-[#0a0b1d] shadow-2xl"
        >
          <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
            <div className="flex items-center gap-2.5">
              <img
                src={zappLogoLight}
                alt="ZAPP India"
                width={96}
                height={26}
                className="h-6 w-auto object-contain"
              />
              <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--color-text-muted)]">
                Index
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              autoFocus
              aria-label="Close chapter navigation"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/15 cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-4">
            <ul className="flex flex-col gap-2">
              <li>
                <button
                  type="button"
                  onClick={() => handleSelect(HERO_SECTION_ID)}
                  aria-current={activeSectionId === HERO_SECTION_ID ? 'location' : undefined}
                  className={[
                    'flex min-h-12 w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-colors cursor-pointer',
                    activeSectionId === HERO_SECTION_ID
                      ? 'border-[var(--zapp-orange)]/70 bg-[var(--zapp-orange)]/15 text-white'
                      : 'border-white/8 bg-white/[0.02] text-[var(--color-text-secondary)] hover:border-white/20 hover:bg-white/[0.06] hover:text-white',
                  ].join(' ')}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-semibold text-[var(--zapp-yellow)]">
                      00
                    </span>
                    <span className="text-sm font-semibold">Proposal Cover</span>
                  </div>
                  <Sparkles className="h-4 w-4 shrink-0 text-[var(--zapp-yellow)]" aria-hidden="true" />
                </button>
              </li>

              {PROPOSAL_CHAPTERS.map((chapter) => {
                const isActive = activeSectionId === chapter.id;
                const isLive = chapter.status === 'live';

                return (
                  <li key={chapter.id}>
                    <button
                      type="button"
                      onClick={() => handleSelect(chapter.id)}
                      aria-current={isActive ? 'location' : undefined}
                      className={[
                        'flex min-h-13 w-full items-start justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-colors cursor-pointer',
                        isActive
                          ? 'border-[var(--zapp-purple)] bg-[var(--zapp-purple)]/20 text-white'
                          : 'border-white/8 bg-white/[0.02] text-[var(--color-text-secondary)] hover:border-white/20 hover:bg-white/[0.06] hover:text-white',
                      ].join(' ')}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={[
                            'mt-0.5 font-mono text-xs font-semibold',
                            isActive ? 'text-[var(--zapp-yellow)]' : 'text-[var(--zapp-orange)]',
                          ].join(' ')}
                        >
                          {chapter.number}
                        </span>
                        <div className="flex flex-col gap-0.5">
                          <span className="text-sm font-semibold leading-snug text-white">
                            {chapter.title}
                          </span>
                          <span
                            className={[
                              'font-mono text-[10px] uppercase tracking-wider',
                              isLive
                                ? 'text-[var(--zapp-yellow)]/90'
                                : 'text-[var(--color-text-muted)]',
                            ].join(' ')}
                          >
                            {chapter.phaseLabel}
                          </span>
                        </div>
                      </div>
                      <ArrowUpRight
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-text-muted)]"
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="flex flex-col gap-3 border-t border-white/10 bg-[#070815] px-5 py-4">
            <button
              type="button"
              onClick={() => {
                onClose();
                window.requestAnimationFrame(() => openContactModal());
              }}
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[var(--zapp-orange)] to-[#ff8c2e] px-4 py-2.5 text-xs font-bold tracking-wide text-white shadow-md cursor-pointer"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>CONTACT THE ENGINEER</span>
            </button>

            <div className="flex items-start gap-2.5 text-xs text-[var(--color-text-muted)]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--zapp-cyan)]" aria-hidden="true" />
              <div className="flex flex-col gap-0.5">
                <span className="font-semibold text-[var(--color-text-secondary)]">
                  {ZAPP_BRAND.name} · {ZAPP_BRAND.city}
                </span>
                <span>{ZAPP_BRAND.hours}</span>
              </div>
            </div>
          </div>
        </nav>
      </div>
    </dialog>
  );
}

import { ChevronDown, Layers } from 'lucide-react';
import { HERO_SECTION_ID, PROPOSAL_CHAPTERS } from '../../data/proposal';

export interface ChapterProgressRailProps {
  activeSectionId: string;
  onNavigate: (sectionId: string) => void;
  onOpenDrawer: () => void;
}

/**
 * Dual-mode presentation progress indicator:
 * - Desktop (lg+): sleek vertical chapter rail along the right viewport edge.
 * - Mobile (<lg): compact bottom floating pill for thumb-friendly navigation.
 */
export function ChapterProgressRail({
  activeSectionId,
  onNavigate,
  onOpenDrawer,
}: ChapterProgressRailProps) {
  const allNodes = [
    { id: HERO_SECTION_ID, number: '00', label: 'Proposal Cover' },
    ...PROPOSAL_CHAPTERS.map((c) => ({
      id: c.id,
      number: c.number,
      label: c.title,
    })),
  ];

  const currentIndex = Math.max(
    0,
    allNodes.findIndex((n) => n.id === activeSectionId)
  );
  const currentNode = allNodes[currentIndex];
  const nextNode = allNodes[(currentIndex + 1) % allNodes.length];

  return (
    <>
      {/* Desktop Vertical Progress Rail */}
      <aside
        aria-label="Chapter progress"
        className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-2 lg:flex"
      >
        <div className="flex flex-col items-center gap-1.5 rounded-full border border-white/10 bg-[#0d0e26]/85 px-2 py-3 backdrop-blur-md">
          {allNodes.map((node) => {
            const isActive = node.id === activeSectionId;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => onNavigate(node.id)}
                aria-label={`${node.number}: ${node.label}`}
                aria-current={isActive ? 'step' : undefined}
                title={`${node.number} · ${node.label}`}
                className="group relative flex h-7 w-7 items-center justify-center rounded-full cursor-pointer"
              >
                <span
                  className={[
                    'block rounded-full transition-all duration-200',
                    isActive
                      ? 'h-3 w-3 bg-[var(--zapp-orange)] shadow-[0_0_12px_rgba(255,107,26,0.85)]'
                      : 'h-1.5 w-1.5 bg-white/30 group-hover:h-2.5 group-hover:w-2.5 group-hover:bg-white/80',
                  ].join(' ')}
                />
              </button>
            );
          })}
        </div>
      </aside>

      {/* Mobile Bottom Compact Presentation Bar */}
      <div className="pointer-events-none fixed inset-x-0 bottom-3 z-30 flex justify-center px-3 pb-[env(safe-area-inset-bottom)] lg:hidden">
        <div className="pointer-events-auto flex w-full max-w-[min(28rem,calc(100vw-1.5rem))] items-center justify-between gap-2 rounded-full border border-white/15 bg-[#0d0e26]/95 p-1.5 shadow-2xl backdrop-blur-md">
          <button
            type="button"
            onClick={onOpenDrawer}
            className="flex min-h-10 min-w-0 flex-1 items-center gap-2 rounded-full px-3 py-1.5 text-left transition-colors hover:bg-white/10 cursor-pointer"
            aria-label={`Viewing ${currentNode.number} ${currentNode.label}. Open chapters list`}
          >
            <Layers className="h-4 w-4 shrink-0 text-[var(--zapp-orange)]" aria-hidden="true" />
            <span className="truncate font-mono text-xs font-semibold text-white">
              {currentNode.number} <span className="text-[var(--color-text-muted)]">/ 08</span>{' '}
              <span className="font-sans font-medium text-[var(--color-text-secondary)]">
                · {currentNode.label}
              </span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate(nextNode.id)}
            aria-label={`Jump to ${nextNode.label}`}
            className="inline-flex min-h-10 shrink-0 items-center gap-1 rounded-full bg-[var(--zapp-purple)] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[var(--zapp-purple-bright)] cursor-pointer"
          >
            <span>{currentIndex === allNodes.length - 1 ? 'Top' : 'Next'}</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform ${
                currentIndex === allNodes.length - 1 ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </>
  );
}

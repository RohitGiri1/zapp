import { useState } from 'react';
import { ArrowRight, Sparkles, Users } from 'lucide-react';
import { CUSTOMER_SEGMENTS, type CustomerSegment } from '../../data/biDemoData';

const BADGE_CLASSES: Record<CustomerSegment['accent'], string> = {
  orange: 'border-[var(--zapp-orange)]/45 bg-[var(--zapp-orange)]/15 text-[var(--zapp-orange)]',
  purple: 'border-[var(--zapp-purple)]/50 bg-[var(--zapp-purple)]/20 text-[var(--zapp-purple-bright)]',
  yellow: 'border-[var(--zapp-yellow)]/45 bg-[var(--zapp-yellow)]/15 text-[var(--zapp-yellow)]',
  cyan: 'border-[var(--zapp-cyan)]/45 bg-[var(--zapp-cyan)]/15 text-[var(--zapp-cyan)]',
};

/**
 * Customer Intelligence Center: 6 clickable illustrative segments with an
 * interactive detail panel showing characteristics and proposed campaigns.
 */
export function CustomerIntelligencePanel() {
  const [selectedId, setSelectedId] = useState<string>(CUSTOMER_SEGMENTS[3].id);
  const selected =
    CUSTOMER_SEGMENTS.find((s) => s.id === selectedId) ?? CUSTOMER_SEGMENTS[0];

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--zapp-yellow)]">
            Customer Intelligence Center · Demo Data
          </span>
          <h4 className="mt-1 font-[family-name:var(--font-display)] text-lg font-bold text-white sm:text-xl">
            Understand the People Behind Every Visit.
          </h4>
        </div>
        <span className="font-mono text-[11px] text-[var(--color-text-muted)]">
          Tap any segment to inspect strategy
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* 6 Clickable Segments */}
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:col-span-7">
          {CUSTOMER_SEGMENTS.map((seg) => {
            const isSelected = seg.id === selected.id;
            return (
              <button
                key={seg.id}
                type="button"
                onClick={() => setSelectedId(seg.id)}
                aria-pressed={isSelected}
                className={[
                  'flex flex-col justify-between gap-2.5 rounded-2xl border p-4 text-left transition-all cursor-pointer',
                  isSelected
                    ? 'border-[var(--zapp-orange)] bg-[#191638] shadow-[0_0_24px_-10px_rgba(255,107,26,0.55)]'
                    : 'border-white/10 bg-[#0d0e26] hover:border-white/25',
                ].join(' ')}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${BADGE_CLASSES[seg.accent]}`}
                  >
                    {seg.demoCount}
                  </span>
                  <Users className="h-4 w-4 text-[var(--color-text-muted)]" aria-hidden="true" />
                </div>

                <div>
                  <h5 className="text-sm font-bold text-white">{seg.name}</h5>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                    {seg.description}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-[var(--zapp-yellow)]">
                  <span>Inspect Strategy</span>
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Segment Detail Panel */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[var(--zapp-purple)]/50 bg-gradient-to-br from-[#19123a] to-[#0d0e26] p-5 lg:col-span-5">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--zapp-yellow)]">
                Selected Segment Profile
              </span>
              <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[10px] text-white">
                {selected.demoCount}
              </span>
            </div>

            <h5 className="font-[family-name:var(--font-display)] text-xl font-bold text-white">
              {selected.name}
            </h5>
            <p className="text-xs leading-relaxed text-[var(--color-text-secondary)] sm:text-sm">
              {selected.description}
            </p>

            <div className="rounded-xl border border-white/10 bg-black/30 p-3.5">
              <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--zapp-cyan)]">
                Suggested Engagement Strategy
              </div>
              <p className="mt-1 text-xs leading-relaxed text-white sm:text-sm">
                {selected.suggestedStrategy}
              </p>
            </div>

            <div className="rounded-xl border border-[var(--zapp-orange)]/35 bg-[var(--zapp-orange)]/10 p-3.5">
              <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--zapp-orange)]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Recommended Offer</span>
              </div>
              <p className="mt-1 text-xs font-semibold text-white sm:text-sm">
                {selected.recommendedOffer}
              </p>
            </div>

            <div className="flex flex-col gap-1.5 pt-1">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-text-muted)]">
                Illustrative Aggregate Characteristics
              </span>
              {selected.sampleTraits.map((trait) => (
                <div
                  key={trait}
                  className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-1.5 text-xs text-[var(--color-text-secondary)]"
                >
                  • {trait}
                </div>
              ))}
            </div>
          </div>

          <p className="font-mono text-[10px] text-[var(--color-text-muted)]">
            Aggregate sample segments only — zero personal customer data exposed.
          </p>
        </div>
      </div>
    </div>
  );
}

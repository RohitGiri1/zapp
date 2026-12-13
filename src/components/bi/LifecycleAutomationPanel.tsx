import { useState } from 'react';
import { ArrowDown, ArrowRight, Sparkles, Workflow } from 'lucide-react';
import { LIFECYCLE_STAGES } from '../../data/biDemoData';

/**
 * Interactive 8-stage Customer Lifecycle Automation visualizer.
 */
export function LifecycleAutomationPanel() {
  const [activeStepIdx, setActiveStepIdx] = useState<number>(2);
  const selected = LIFECYCLE_STAGES[activeStepIdx] ?? LIFECYCLE_STAGES[0];

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--zapp-cyan)]">
            Customer Lifecycle Automation · Proposed Rules
          </span>
          <h4 className="mt-1 font-[family-name:var(--font-display)] text-lg font-bold text-white sm:text-xl">
            Automated Engagement From First Visit to Loyal Advocate.
          </h4>
        </div>
        <span className="font-mono text-[11px] text-[var(--color-text-muted)]">
          Click any stage to view automation rule
        </span>
      </div>

      {/* 8-Stage Flow */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {LIFECYCLE_STAGES.map((stage, idx) => {
          const isSelected = idx === activeStepIdx;
          return (
            <div key={stage.step} className="relative flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveStepIdx(idx)}
                aria-pressed={isSelected}
                className={[
                  'flex min-h-20 w-full flex-col justify-between gap-2 rounded-2xl border p-3.5 text-left transition-all cursor-pointer',
                  isSelected
                    ? 'border-[var(--zapp-orange)] bg-[#1c1638] shadow-[0_0_22px_-8px_rgba(255,107,26,0.55)]'
                    : 'border-white/10 bg-[#0d0e26] hover:border-white/25',
                ].join(' ')}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold text-[var(--zapp-yellow)]">
                    STAGE {stage.step}
                  </span>
                  {idx < LIFECYCLE_STAGES.length - 1 && (
                    <span className="text-[var(--color-text-muted)]" aria-hidden="true">
                      <ArrowRight className="hidden h-3.5 w-3.5 sm:block" />
                      <ArrowDown className="h-3.5 w-3.5 sm:hidden" />
                    </span>
                  )}
                </div>
                <div className="font-mono text-xs font-bold tracking-tight text-white">
                  {stage.label}
                </div>
              </button>
            </div>
          );
        })}
      </div>

      {/* Stage Rule & Purpose Detail */}
      <div className="grid grid-cols-1 gap-4 rounded-2xl border border-[var(--zapp-purple)]/45 bg-gradient-to-r from-[#171336] to-[#0d0e26] p-5 md:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--zapp-yellow)]">
            <Workflow className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Automation Rule · {selected.label}</span>
          </div>
          <p className="text-sm font-semibold leading-relaxed text-white">{selected.rule}</p>
        </div>

        <div className="flex flex-col gap-1.5 border-t border-white/10 pt-3 md:border-l md:border-t-0 md:pl-5 md:pt-0">
          <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--zapp-cyan)]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Business Purpose</span>
          </div>
          <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
            {selected.purpose}
          </p>
        </div>
      </div>
    </div>
  );
}

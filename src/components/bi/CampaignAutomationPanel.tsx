import { useState } from 'react';
import { Bell, Calendar, CheckCircle2, Pause, Play, Sparkles } from 'lucide-react';
import { CAMPAIGN_TEMPLATES } from '../../data/biDemoData';

const SCHEDULE_OPTIONS = [
  'Instant Trigger (Demo)',
  'Thursday 6:00 PM Weekly',
  '21 Days Before Birthday',
  'After 30 Days Inactivity',
];

/**
 * Smart Marketing & Campaign Automation: 5 interactive templates with
 * notification preview, demo budget control, schedule, and active/pause state.
 */
export function CampaignAutomationPanel() {
  const [selectedId, setSelectedId] = useState<string>(CAMPAIGN_TEMPLATES[0].id);
  const [activeMap, setActiveMap] = useState<Record<string, boolean>>({
    birthday: true,
    comeback: true,
    weekend: false,
    referral: true,
    'new-attraction': false,
  });
  const [budgets, setBudgets] = useState<Record<string, number>>(() =>
    Object.fromEntries(CAMPAIGN_TEMPLATES.map((c) => [c.id, c.defaultBudget]))
  );
  const [schedules, setSchedules] = useState<Record<string, string>>({
    birthday: SCHEDULE_OPTIONS[2],
    comeback: SCHEDULE_OPTIONS[3],
    weekend: SCHEDULE_OPTIONS[1],
    referral: SCHEDULE_OPTIONS[0],
    'new-attraction': SCHEDULE_OPTIONS[0],
  });
  const [scheduledToast, setScheduledToast] = useState<string | null>(null);

  const selected =
    CAMPAIGN_TEMPLATES.find((c) => c.id === selectedId) ?? CAMPAIGN_TEMPLATES[0];
  const isActive = activeMap[selected.id] ?? false;
  const budget = budgets[selected.id] ?? selected.defaultBudget;
  const schedule = schedules[selected.id] ?? SCHEDULE_OPTIONS[0];

  const handleScheduleSample = () => {
    setActiveMap((prev) => ({ ...prev, [selected.id]: true }));
    setScheduledToast(`Sample "${selected.name}" scheduled (${schedule})`);
    window.setTimeout(() => setScheduledToast(null), 3000);
  };

  return (
    <div className="flex flex-col gap-5">
      <div>
        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--zapp-orange)]">
          Smart Marketing &amp; Campaign Automation · Demo Data
        </span>
        <h4 className="mt-1 font-[family-name:var(--font-display)] text-lg font-bold text-white sm:text-xl">
          Reach the Right Customer. At the Right Moment.
        </h4>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* 5 Campaign Templates */}
        <div className="flex flex-col gap-2 lg:col-span-5">
          {CAMPAIGN_TEMPLATES.map((camp) => {
            const selectedNow = camp.id === selected.id;
            const running = activeMap[camp.id];
            return (
              <button
                key={camp.id}
                type="button"
                onClick={() => setSelectedId(camp.id)}
                className={[
                  'flex flex-col gap-1.5 rounded-2xl border p-3.5 text-left transition-all cursor-pointer',
                  selectedNow
                    ? 'border-[var(--zapp-orange)] bg-[#1b1636]'
                    : 'border-white/10 bg-[#0d0e26] hover:border-white/25',
                ].join(' ')}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-white">{camp.name}</span>
                  <span
                    className={[
                      'rounded-full px-2 py-0.5 font-mono text-[9px] font-semibold uppercase',
                      running
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : 'bg-white/10 text-[var(--color-text-muted)]',
                    ].join(' ')}
                  >
                    {running ? 'Active (Demo)' : 'Paused'}
                  </span>
                </div>
                <span className="text-[11px] text-[var(--color-text-secondary)]">
                  Trigger: {camp.trigger}
                </span>
              </button>
            );
          })}
        </div>

        {/* Campaign Configurator & Preview */}
        <div className="flex flex-col gap-4 rounded-2xl border border-white/12 bg-[#0d0e26] p-4 sm:p-5 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
            <div>
              <div className="font-mono text-xs font-bold text-[var(--zapp-yellow)]">
                {selected.name}
              </div>
              <div className="text-xs text-[var(--color-text-secondary)]">
                Target Segment: <strong className="text-white">{selected.targetSegment}</strong>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                setActiveMap((prev) => ({ ...prev, [selected.id]: !isActive }))
              }
              className={[
                'inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors cursor-pointer',
                isActive
                  ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-300'
                  : 'border-white/20 bg-white/5 text-white',
              ].join(' ')}
            >
              {isActive ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Pause Demo</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Activate Demo</span>
                </>
              )}
            </button>
          </div>

          {/* Notification Preview */}
          <div className="rounded-xl border border-[var(--zapp-purple)]/40 bg-gradient-to-r from-[#1a1338] to-[#11152e] p-3.5">
            <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--zapp-yellow)]">
              <Bell className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Mobile Notification Preview</span>
            </div>
            <p className="mt-1.5 text-sm font-semibold text-white">“{selected.message}”</p>
          </div>

          {/* Demo Budget & Schedule Controls */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5 rounded-xl border border-white/10 bg-black/25 p-3">
              <div className="flex justify-between text-xs">
                <label htmlFor="demo-camp-budget" className="text-[var(--color-text-muted)]">
                  Demo Promo Budget
                </label>
                <span className="font-mono font-bold text-white">
                  ₹{budget.toLocaleString('en-IN')}
                </span>
              </div>
              <input
                id="demo-camp-budget"
                type="range"
                min={2000}
                max={20000}
                step={500}
                value={budget}
                onChange={(e) =>
                  setBudgets((prev) => ({ ...prev, [selected.id]: Number(e.target.value) }))
                }
                className="accent-[var(--zapp-orange)]"
              />
            </div>

            <div className="flex flex-col gap-1.5 rounded-xl border border-white/10 bg-black/25 p-3">
              <label
                htmlFor="demo-camp-schedule"
                className="flex items-center gap-1.5 text-xs text-[var(--color-text-muted)]"
              >
                <Calendar className="h-3.5 w-3.5 text-[var(--zapp-cyan)]" aria-hidden="true" />
                <span>Sample Schedule</span>
              </label>
              <select
                id="demo-camp-schedule"
                value={schedule}
                onChange={(e) =>
                  setSchedules((prev) => ({ ...prev, [selected.id]: e.target.value }))
                }
                className="rounded-lg border border-white/12 bg-[#0b0d1f] px-2.5 py-1.5 text-xs font-semibold text-white outline-none"
              >
                {SCHEDULE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt} className="bg-[#0b0d1f]">
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Sample Performance Metrics (Illustrative Demo Data) */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {[
              { label: 'Target Audience', value: selected.demoAudience.toLocaleString('en-IN') },
              { label: 'Notifications Sent', value: selected.demoSent.toLocaleString('en-IN') },
              { label: 'Open Rate', value: selected.demoOpenRate },
              { label: 'Offer Redemptions', value: selected.demoRedemptions.toLocaleString('en-IN') },
            ].map((m) => (
              <div
                key={m.label}
                className="rounded-xl border border-white/8 bg-white/[0.02] p-2.5 text-center"
              >
                <div className="font-mono text-base font-bold text-white">{m.value}</div>
                <div className="text-[10px] text-[var(--color-text-muted)]">{m.label}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <span className="flex items-center gap-1.5 font-mono text-[10px] text-[var(--color-text-muted)]">
              <Sparkles className="h-3 w-3 text-[var(--zapp-yellow)]" aria-hidden="true" />
              Illustrative Demo Data — no real notifications sent
            </span>

            <button
              type="button"
              onClick={handleScheduleSample}
              className="min-h-10 rounded-full bg-[var(--zapp-orange)] px-4 py-2 text-xs font-bold text-white hover:bg-[var(--zapp-orange-soft)] cursor-pointer"
            >
              Schedule Sample Campaign
            </button>
          </div>

          {scheduledToast && (
            <div className="flex items-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-300">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{scheduledToast}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

import { Building2, Check, CreditCard, Globe2, MapPin } from 'lucide-react';
import {
  BRANCH_OPTIONS,
  MULTI_BRANCH_CAPABILITIES,
  getDemoKpis,
  type BranchId,
  type DateRangeId,
} from '../../data/biDemoData';

/**
 * Multi-Branch Management: Demonstrates centralized oversight across Ludhiana
 * Flagship (existing) and conceptual future expansion branches.
 */
export function MultiBranchPanel({
  selectedBranchId,
  dateRange,
  onSelectBranch,
}: {
  selectedBranchId: BranchId;
  dateRange: DateRangeId;
  onSelectBranch: (branchId: BranchId) => void;
}) {
  const individualBranches = BRANCH_OPTIONS.filter((b) => b.id !== 'all');

  return (
    <div className="flex flex-col gap-5">
      <div>
        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--zapp-yellow)]">
          Multi-Branch Management · Conceptual Expansion Model
        </span>
        <h4 className="mt-1 font-[family-name:var(--font-display)] text-lg font-bold text-white sm:text-xl">
          One ZAPP Today. A Network of Experiences Tomorrow.
        </h4>
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {BRANCH_OPTIONS.map((branch) => {
          const isSelected = selectedBranchId === branch.id;
          return (
            <button
              key={branch.id}
              type="button"
              onClick={() => onSelectBranch(branch.id)}
              className={[
                'inline-flex min-h-10 items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
                isSelected
                  ? 'border-[var(--zapp-orange)] bg-[var(--zapp-orange)] text-white'
                  : 'border-white/12 bg-[#0d0e26] text-[var(--color-text-secondary)] hover:text-white',
              ].join(' ')}
            >
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{branch.shortName}</span>
            </button>
          );
        })}
      </div>

      {/* Branch Comparison Grid */}
      <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
        {individualBranches.map((branch) => {
          const branchKpis = getDemoKpis(branch.id, dateRange);
          const isHighlighted =
            selectedBranchId === 'all' || selectedBranchId === branch.id;

          return (
            <button
              key={branch.id}
              type="button"
              onClick={() => onSelectBranch(branch.id)}
              className={[
                'flex flex-col gap-3 rounded-2xl border p-4 text-left transition-all cursor-pointer',
                isHighlighted
                  ? 'border-[var(--zapp-purple)]/60 bg-[#141736]'
                  : 'border-white/8 bg-[#0d0e26]/70 opacity-65 hover:opacity-100',
              ].join(' ')}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span
                    className={[
                      'inline-block rounded-full px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider',
                      branch.isConceptual
                        ? 'bg-white/10 text-[var(--color-text-muted)]'
                        : 'bg-[var(--zapp-yellow)]/15 text-[var(--zapp-yellow)]',
                    ].join(' ')}
                  >
                    {branch.statusLabel}
                  </span>
                  <h5 className="mt-1.5 text-sm font-bold text-white">{branch.shortName}</h5>
                </div>
                <Building2 className="h-4 w-4 shrink-0 text-[var(--zapp-cyan)]" aria-hidden="true" />
              </div>

              <div className="grid grid-cols-2 gap-2 border-t border-white/10 pt-2.5 text-xs">
                <div>
                  <div className="text-[10px] text-[var(--color-text-muted)]">Demo Revenue</div>
                  <div className="font-mono font-bold text-white">{branchKpis[0].value}</div>
                </div>
                <div>
                  <div className="text-[10px] text-[var(--color-text-muted)]">Demo Bookings</div>
                  <div className="font-mono font-bold text-[var(--zapp-yellow)]">
                    {branchKpis[1].value}
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Centralized Capabilities + Shared Customer Account */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="rounded-2xl border border-white/10 bg-[#0d0e26] p-4 lg:col-span-7">
          <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--zapp-yellow)]">
            Managed Centrally From One Owner Platform
          </div>
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {MULTI_BRANCH_CAPABILITIES.map((cap) => (
              <div
                key={cap}
                className="flex items-center gap-2 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2 text-xs font-medium text-white"
              >
                <Check className="h-3.5 w-3.5 shrink-0 text-[var(--zapp-orange)]" aria-hidden="true" />
                <span>{cap}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[var(--zapp-cyan)]/40 bg-gradient-to-br from-[#122038] to-[#0d0e26] p-4 lg:col-span-5">
          <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--zapp-cyan)]">
            <Globe2 className="h-4 w-4" aria-hidden="true" />
            <span>Cross-Branch Customer Account</span>
          </div>
          <p className="text-xs leading-relaxed text-[var(--color-text-secondary)] sm:text-sm">
            With a centralized digital backend, a guest could use the same ZAPP account, wallet balance, and loyalty points across participating ZAPP cities — subject to proposed wallet and backend integration.
          </p>
          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-[11px] text-white">
            <CreditCard className="h-4 w-4 shrink-0 text-[var(--zapp-yellow)]" aria-hidden="true" />
            <span>One ZAPP Account · Ludhiana + Future Cities (Conceptual)</span>
          </div>
        </div>
      </div>
    </div>
  );
}

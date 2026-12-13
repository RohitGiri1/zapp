import { getDemoKpis, type BranchId, type DateRangeId } from '../../data/biDemoData';
import {
  AttractionPerfChart,
  BookingDistDonut,
  CustomerGrowthChart,
  RetentionTrendChart,
  RevenueTrendChart,
} from './BiCharts';

const ACCENT_BORDER = {
  orange: 'border-t-[var(--zapp-orange)]',
  purple: 'border-t-[var(--zapp-purple)]',
  cyan: 'border-t-[var(--zapp-cyan)]',
  yellow: 'border-t-[var(--zapp-yellow)]',
} as const;

export function OverviewPanel({
  branchId,
  dateRange,
}: {
  branchId: BranchId;
  dateRange: DateRangeId;
}) {
  const kpis = getDemoKpis(branchId, dateRange);

  return (
    <div className="flex flex-col gap-5">
      {/* 6 KPI Cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {kpis.map((kpi) => (
          <div
            key={kpi.id}
            className={`flex flex-col gap-1.5 rounded-2xl border border-white/10 border-t-2 ${ACCENT_BORDER[kpi.accent]} bg-[#0d0e26] p-4`}
          >
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
              {kpi.label}
            </span>
            <div className="font-[family-name:var(--font-display)] text-2xl font-bold text-white">
              {kpi.value}
            </div>
            <span className="font-mono text-[10px] text-[var(--zapp-yellow)]/90">
              {kpi.sublabel}
            </span>
          </div>
        ))}
      </div>

      {/* 5 Interactive Charts */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <RevenueTrendChart branchId={branchId} dateRange={dateRange} />
        <CustomerGrowthChart branchId={branchId} />
        <AttractionPerfChart branchId={branchId} />
        <BookingDistDonut />
      </div>

      <RetentionTrendChart />
    </div>
  );
}

import { useState } from 'react';
import {
  BOOKING_DISTRIBUTION,
  RETENTION_TREND,
  getAttractionPerformance,
  getCustomerGrowthSeries,
  getRevenueTrendSeries,
  type BranchId,
  type DateRangeId,
} from '../../data/biDemoData';

function ChartCard({
  title,
  subtitle,
  tooltipText,
  children,
}: {
  title: string;
  subtitle: string;
  tooltipText?: string | null;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#0d0e26] p-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h4 className="text-sm font-bold text-white">{title}</h4>
          <p className="text-[11px] text-[var(--color-text-muted)]">{subtitle}</p>
        </div>
        <span className="shrink-0 rounded-full border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-[var(--zapp-yellow)]">
          Demo Data
        </span>
      </div>

      {children}

      <div className="min-h-6 rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-1 font-mono text-[11px] text-[var(--color-text-secondary)]">
        {tooltipText ?? 'Hover or tap chart points to inspect illustrative values'}
      </div>
    </div>
  );
}

/**
 * A. Revenue Trends interactive SVG area/line chart.
 */
export function RevenueTrendChart({
  branchId,
  dateRange,
}: {
  branchId: BranchId;
  dateRange: DateRangeId;
}) {
  const series = getRevenueTrendSeries(branchId, dateRange);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const maxVal = Math.max(...series.map((d) => d.value), 1);

  const w = 320;
  const h = 130;
  const padX = 18;
  const padY = 16;

  const points = series.map((d, i) => {
    const x = padX + (i * (w - padX * 2)) / Math.max(1, series.length - 1);
    const y = h - padY - (d.value / maxVal) * (h - padY * 2);
    return { ...d, x, y };
  });

  const polyline = points.map((p) => `${p.x},${p.y}`).join(' ');
  const areaPath = `M ${points[0].x},${h - padY} L ${points.map((p) => `${p.x},${p.y}`).join(' L ')} L ${points[points.length - 1].x},${h - padY} Z`;

  const activePoint = hoveredIdx !== null ? points[hoveredIdx] : null;

  return (
    <ChartCard
      title="Revenue Trends"
      subtitle="Illustrative pattern across selected range"
      tooltipText={
        activePoint
          ? `${activePoint.label}: ₹${(activePoint.value * 1000).toLocaleString('en-IN')} (Demo)`
          : null
      }
    >
      <svg viewBox={`0 0 ${w} ${h}`} className="h-36 w-full overflow-visible" role="img" aria-label="Revenue trends demo chart">
        <defs>
          <linearGradient id="zappRevGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ff6b1a" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#ff6b1a" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <path d={areaPath} fill="url(#zappRevGrad)" />
        <polyline
          fill="none"
          stroke="#ff6b1a"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={polyline}
        />
        {points.map((p, idx) => (
          <g key={p.label}>
            <circle
              cx={p.x}
              cy={p.y}
              r={hoveredIdx === idx ? 5.5 : 3.5}
              fill={hoveredIdx === idx ? '#ffb800' : '#ff6b1a'}
              stroke="#0d0e26"
              strokeWidth="1.5"
              className="cursor-pointer"
              onMouseEnter={() => setHoveredIdx(idx)}
              onClick={() => setHoveredIdx(idx)}
            />
            <text
              x={p.x}
              y={h - 2}
              textAnchor="middle"
              fill="#9397b8"
              fontSize="9"
              fontFamily="JetBrains Mono, monospace"
            >
              {p.label}
            </text>
          </g>
        ))}
      </svg>
    </ChartCard>
  );
}

/**
 * B. Customer Growth grouped bar chart (New vs Returning).
 */
export function CustomerGrowthChart({ branchId }: { branchId: BranchId }) {
  const data = getCustomerGrowthSeries(branchId);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const maxVal = Math.max(...data.map((d) => Math.max(d.newCount, d.returningCount)), 1);

  const active = activeIdx !== null ? data[activeIdx] : null;

  return (
    <ChartCard
      title="Customer Growth"
      subtitle="New vs returning visitors (illustrative)"
      tooltipText={
        active
          ? `${active.label}: ${active.newCount} new · ${active.returningCount} returning (Demo)`
          : null
      }
    >
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-4 text-[11px]">
          <span className="inline-flex items-center gap-1.5 text-[var(--color-text-secondary)]">
            <span className="h-2.5 w-2.5 rounded-sm bg-[var(--zapp-cyan)]" /> New
          </span>
          <span className="inline-flex items-center gap-1.5 text-[var(--color-text-secondary)]">
            <span className="h-2.5 w-2.5 rounded-sm bg-[var(--zapp-purple)]" /> Returning
          </span>
        </div>

        <div className="grid h-32 grid-cols-5 items-end gap-2 pt-2">
          {data.map((d, idx) => {
            const newH = Math.max(12, Math.round((d.newCount / maxVal) * 90));
            const retH = Math.max(10, Math.round((d.returningCount / maxVal) * 90));
            return (
              <button
                key={d.label}
                type="button"
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                className="flex h-full flex-col items-center justify-end gap-1 rounded-lg p-1 hover:bg-white/[0.04] cursor-pointer"
                aria-label={`${d.label}: ${d.newCount} new, ${d.returningCount} returning`}
              >
                <div className="flex items-end gap-1">
                  <div
                    className="w-3 rounded-t bg-[var(--zapp-cyan)] transition-all sm:w-3.5"
                    style={{ height: `${newH}px` }}
                  />
                  <div
                    className="w-3 rounded-t bg-[var(--zapp-purple)] transition-all sm:w-3.5"
                    style={{ height: `${retH}px` }}
                  />
                </div>
                <span className="font-mono text-[10px] text-[var(--color-text-muted)]">
                  {d.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </ChartCard>
  );
}

/**
 * C. Attraction Performance interactive horizontal bars.
 */
export function AttractionPerfChart({ branchId }: { branchId: BranchId }) {
  const items = getAttractionPerformance(branchId);
  const [hovered, setHovered] = useState<string | null>(null);
  const maxVal = Math.max(...items.map((i) => i.bookings), 1);

  const selected = items.find((i) => i.name === hovered);

  return (
    <ChartCard
      title="Attraction Performance"
      subtitle="Trampoline, VR, Bowling & Arcade comparison"
      tooltipText={
        selected ? `${selected.name}: ${selected.bookings.toLocaleString('en-IN')} demo bookings` : null
      }
    >
      <div className="flex flex-col gap-2.5 py-1">
        {items.map((item) => {
          const pct = Math.round((item.bookings / maxVal) * 100);
          return (
            <button
              key={item.name}
              type="button"
              onMouseEnter={() => setHovered(item.name)}
              onClick={() => setHovered(item.name)}
              className="flex flex-col gap-1 text-left cursor-pointer"
            >
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-white">{item.name}</span>
                <span className="font-mono text-[11px] text-[var(--color-text-secondary)]">
                  {item.bookings.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{ width: `${pct}%`, backgroundColor: item.color }}
                />
              </div>
            </button>
          );
        })}
      </div>
    </ChartCard>
  );
}

/**
 * D. Booking Distribution interactive SVG donut chart.
 */
export function BookingDistDonut() {
  const [selectedLabel, setSelectedLabel] = useState<string | null>(null);
  const radius = 40;
  const circumference = 2 * Math.PI * radius;

  const segments = BOOKING_DISTRIBUTION.map((seg, index) => {
    const dash = (seg.share / 100) * circumference;
    const priorShare = BOOKING_DISTRIBUTION.slice(0, index).reduce(
      (sum, item) => sum + item.share,
      0
    );
    const offset = -((priorShare / 100) * circumference);
    return { ...seg, dash, offset };
  });

  const activeSeg = BOOKING_DISTRIBUTION.find((s) => s.label === selectedLabel);

  return (
    <ChartCard
      title="Booking Distribution"
      subtitle="Online, walk-in & event enquiry mix"
      tooltipText={
        activeSeg ? `${activeSeg.label}: ${activeSeg.share}% (Illustrative Share)` : null
      }
    >
      <div className="flex items-center gap-4 py-1">
        <svg viewBox="0 0 110 110" className="h-28 w-28 shrink-0" role="img" aria-label="Booking distribution donut chart">
          <g transform="rotate(-90 55 55)">
            {segments.map((seg) => (
              <circle
                key={seg.label}
                cx="55"
                cy="55"
                r={radius}
                fill="none"
                stroke={seg.color}
                strokeWidth={selectedLabel === seg.label ? 15 : 12}
                strokeDasharray={`${seg.dash} ${circumference}`}
                strokeDashoffset={seg.offset}
                className="cursor-pointer transition-all"
                onMouseEnter={() => setSelectedLabel(seg.label)}
                onClick={() => setSelectedLabel(seg.label)}
              />
            ))}
          </g>
          <text
            x="55"
            y="53"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="12"
            fontWeight="700"
            fontFamily="Space Grotesk, sans-serif"
          >
            {activeSeg ? `${activeSeg.share}%` : '100%'}
          </text>
          <text
            x="55"
            y="66"
            textAnchor="middle"
            fill="#9397b8"
            fontSize="8"
            fontFamily="JetBrains Mono, monospace"
          >
            DEMO MIX
          </text>
        </svg>

        <div className="flex flex-1 flex-col gap-2">
          {BOOKING_DISTRIBUTION.map((seg) => (
            <button
              key={seg.label}
              type="button"
              onMouseEnter={() => setSelectedLabel(seg.label)}
              onClick={() => setSelectedLabel(seg.label)}
              className="flex items-center justify-between gap-2 rounded-lg px-2 py-1 text-left text-xs hover:bg-white/5 cursor-pointer"
            >
              <span className="flex items-center gap-2 text-[var(--color-text-secondary)]">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: seg.color }}
                />
                <span>{seg.label}</span>
              </span>
              <span className="font-mono font-bold text-white">{seg.share}%</span>
            </button>
          ))}
        </div>
      </div>
    </ChartCard>
  );
}

/**
 * E. Customer Retention trend line chart.
 */
export function RetentionTrendChart() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const w = 320;
  const h = 120;
  const padX = 20;
  const padY = 16;

  const points = RETENTION_TREND.map((d, i) => {
    const x = padX + (i * (w - padX * 2)) / (RETENTION_TREND.length - 1);
    const y = h - padY - (d.rate / 60) * (h - padY * 2);
    return { ...d, x, y };
  });

  const polyline = points.map((p) => `${p.x},${p.y}`).join(' ');
  const active = hoveredIdx !== null ? points[hoveredIdx] : null;

  return (
    <ChartCard
      title="Customer Retention"
      subtitle="Illustrative returning visitor trend over 6 months"
      tooltipText={active ? `${active.label}: ${active.rate}% illustrative index` : null}
    >
      <svg viewBox={`0 0 ${w} ${h}`} className="h-32 w-full overflow-visible" role="img" aria-label="Customer retention trend demo chart">
        <polyline
          fill="none"
          stroke="#8e20ca"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={polyline}
        />
        {points.map((p, idx) => (
          <g key={p.label}>
            <circle
              cx={p.x}
              cy={p.y}
              r={hoveredIdx === idx ? 5.5 : 3.5}
              fill={hoveredIdx === idx ? '#ffb800' : '#a842e3'}
              stroke="#0d0e26"
              strokeWidth="1.5"
              className="cursor-pointer"
              onMouseEnter={() => setHoveredIdx(idx)}
              onClick={() => setHoveredIdx(idx)}
            />
            <text
              x={p.x}
              y={h - 2}
              textAnchor="middle"
              fill="#9397b8"
              fontSize="9"
              fontFamily="JetBrains Mono, monospace"
            >
              {p.label}
            </text>
          </g>
        ))}
      </svg>
    </ChartCard>
  );
}

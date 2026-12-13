import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Activity,
  ArrowDown,
  ArrowLeftRight,
  BarChart3,
  Bot,
  Building2,
  Calendar,
  Cpu,
  LayoutDashboard,
  MapPin,
  Megaphone,
  Server,
  Smartphone,
  Sparkles,
  TrendingUp,
  Users,
  Workflow,
} from 'lucide-react';
import { AiAssistantPanel } from '../components/bi/AiAssistantPanel';
import { CampaignAutomationPanel } from '../components/bi/CampaignAutomationPanel';
import { CustomerIntelligencePanel } from '../components/bi/CustomerIntelligencePanel';
import { LifecycleAutomationPanel } from '../components/bi/LifecycleAutomationPanel';
import { MultiBranchPanel } from '../components/bi/MultiBranchPanel';
import { OverviewPanel } from '../components/bi/OverviewPanel';
import { SectionWrapper } from '../components/layout/SectionWrapper';
import { Button } from '../components/ui/Button';
import { FeatureCard } from '../components/ui/FeatureCard';
import { SectionHeading } from '../components/ui/SectionHeading';
import {
  AI_FUTURE_POSSIBILITIES,
  BRANCH_OPTIONS,
  CENTRAL_PLATFORM_MODULES,
  DATE_RANGE_OPTIONS,
  GROWTH_ENGINE_DRIVERS,
  type BiTabId,
  type BranchId,
  type DateRangeId,
} from '../data/biDemoData';
import { useSmoothScroll } from '../hooks/useSmoothScroll';

const BI_NAV_TABS: { id: BiTabId; label: string; shortLabel: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: 'Overview', shortLabel: 'Overview', icon: LayoutDashboard },
  { id: 'customers', label: 'Customer Intelligence', shortLabel: 'Customers', icon: Users },
  { id: 'assistant', label: 'ZAPP Intelligence AI', shortLabel: 'ZAPP AI', icon: Bot },
  { id: 'campaigns', label: 'Smart Marketing', shortLabel: 'Campaigns', icon: Megaphone },
  { id: 'lifecycle', label: 'Lifecycle Automation', shortLabel: 'Lifecycle', icon: Workflow },
  { id: 'branches', label: 'Multi-Branch Scale', shortLabel: 'Branches', icon: Building2 },
];

const POSSIBILITY_ICONS = [
  <TrendingUp className="h-5 w-5" key="trend" />,
  <Sparkles className="h-5 w-5" key="spark" />,
  <BarChart3 className="h-5 w-5" key="bar" />,
  <Calendar className="h-5 w-5" key="cal" />,
  <Bot className="h-5 w-5" key="bot" />,
];

const POSSIBILITY_ACCENTS = ['orange', 'purple', 'cyan', 'yellow', 'purple'] as const;

/**
 * Chapter 07: AI-Powered ZAPP Business Intelligence Experience.
 * Combines the Customer App <-> Business Dashboard transition, interactive
 * ZAPP Business Control Center SaaS demo, multi-branch control, and Phase 5 handoff.
 */
export function BusinessIntelligenceSection() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollToSection } = useSmoothScroll();

  const [activeTab, setActiveTab] = useState<BiTabId>('overview');
  const [dateRange, setDateRange] = useState<DateRangeId>('30d');
  const [branchId, setBranchId] = useState<BranchId>('all');

  return (
    <SectionWrapper
      id="ai-powered-growth"
      chapterNumber="07"
      surface="abyss"
      ambientGlow="purple"
    >
      <div className="flex flex-col gap-14 sm:gap-16">
        {/* 1. Chapter Introduction & Ecosystem Transition Visual */}
        <div className="flex flex-col gap-8">
          <SectionHeading
            chapterNumber="07"
            eyebrow="AI-Powered Business Intelligence"
            title="Behind Every Great Experience Is Smarter"
            highlight="Business Intelligence."
            description="Give ZAPP the intelligence to understand customers, optimize engagement and make better business decisions."
            accentColor="purple"
          />

          {/* Smartphone <-> Central Ecosystem <-> Analytics Dashboard */}
          <div className="grid grid-cols-1 items-center gap-4 rounded-[var(--radius-lg)] border border-white/10 bg-[#0b0d1f] p-5 sm:p-7 md:grid-cols-11">
            <div className="flex items-center gap-3.5 rounded-2xl border border-[var(--zapp-orange)]/40 bg-[#141732] p-4 md:col-span-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--zapp-orange)]/15 text-[var(--zapp-orange)]">
                <Smartphone className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--zapp-yellow)]">
                  Guest Experience
                </div>
                <div className="text-sm font-bold text-white">ZAPP Mobile App</div>
                <p className="text-xs text-[var(--color-text-secondary)]">
                  Bookings, ReFuel wallet, rewards &amp; referrals
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center gap-1.5 py-1 md:col-span-3">
              <div className="flex items-center gap-2 rounded-full border border-[var(--zapp-purple)]/50 bg-[var(--zapp-purple)]/15 px-3.5 py-1.5">
                <ArrowLeftRight className="h-4 w-4 text-[var(--zapp-yellow)]" aria-hidden="true" />
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
                  One Ecosystem
                </span>
              </div>
              <span className="text-center font-mono text-[10px] text-[var(--color-text-muted)]">
                Proposed unified data sync
              </span>
            </div>

            <div className="flex items-center gap-3.5 rounded-2xl border border-[var(--zapp-cyan)]/45 bg-[#141732] p-4 md:col-span-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--zapp-cyan)]/15 text-[var(--zapp-cyan)]">
                <LayoutDashboard className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--zapp-cyan)]">
                  Owner Intelligence
                </div>
                <div className="text-sm font-bold text-white">ZAPP Control Center</div>
                <p className="text-xs text-[var(--color-text-secondary)]">
                  KPIs, segments, AI insights &amp; campaigns
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Interactive SaaS Owner Dashboard: ZAPP BUSINESS CONTROL CENTER */}
        <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--zapp-purple)]/50 bg-[#080917] shadow-[0_28px_80px_-24px_rgba(0,0,0,0.9),0_0_50px_-22px_rgba(142,32,202,0.45)]">
          {/* Top SaaS Control Bar */}
          <div className="flex flex-col gap-3 border-b border-white/10 bg-[#0d0e26] px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--zapp-purple)] to-[var(--zapp-orange)] text-white">
                <Activity className="h-4.5 w-4.5" aria-hidden="true" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-[family-name:var(--font-display)] text-sm font-bold tracking-wide text-white sm:text-base">
                    ZAPP BUSINESS CONTROL CENTER
                  </span>
                  <span className="rounded-full border border-[var(--zapp-yellow)]/45 bg-[var(--zapp-yellow)]/15 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-[var(--zapp-yellow)]">
                    DEMO DATA
                  </span>
                </div>
                <p className="text-[11px] text-[var(--color-text-muted)]">
                  Interactive SaaS proposal simulation — illustrative metrics only
                </p>
              </div>
            </div>

            {/* Simulated Date & Branch Filters */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1.5 rounded-full border border-white/12 bg-[#070815] px-3 py-1.5">
                <Calendar className="h-3.5 w-3.5 text-[var(--zapp-orange)]" aria-hidden="true" />
                <label htmlFor="bi-date-filter" className="sr-only">
                  Simulated Date Filter
                </label>
                <select
                  id="bi-date-filter"
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value as DateRangeId)}
                  className="bg-transparent text-xs font-semibold text-white outline-none cursor-pointer"
                >
                  {DATE_RANGE_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id} className="bg-[#0d0e26]">
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-1.5 rounded-full border border-white/12 bg-[#070815] px-3 py-1.5">
                <MapPin className="h-3.5 w-3.5 text-[var(--zapp-cyan)]" aria-hidden="true" />
                <label htmlFor="bi-branch-filter" className="sr-only">
                  Simulated Branch Selector
                </label>
                <select
                  id="bi-branch-filter"
                  value={branchId}
                  onChange={(e) => setBranchId(e.target.value as BranchId)}
                  className="bg-transparent text-xs font-semibold text-white outline-none cursor-pointer"
                >
                  {BRANCH_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id} className="bg-[#0d0e26]">
                      {opt.shortName}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Mobile Compact Module Tabs */}
          <div className="border-b border-white/10 bg-[#0a0b1d] px-4 py-3 lg:hidden">
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Control Center Sections">
              {BI_NAV_TABS.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={[
                      'inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors cursor-pointer',
                      active
                        ? 'border-[var(--zapp-orange)] bg-[var(--zapp-orange)] text-white'
                        : 'border-white/10 bg-[#141732] text-[var(--color-text-secondary)]',
                    ].join(' ')}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{tab.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Desktop Sidebar + Workspace Body */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <aside className="hidden flex-col justify-between border-r border-white/10 bg-[#0a0b1d] p-4 lg:col-span-3 lg:flex">
              <nav aria-label="Control Center Modules" className="flex flex-col gap-1.5">
                {BI_NAV_TABS.map((tab) => {
                  const Icon = tab.icon;
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={[
                        'flex min-h-11 items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition-colors cursor-pointer',
                        active
                          ? 'border-[var(--zapp-orange)]/70 bg-[var(--zapp-orange)]/15 text-white'
                          : 'border-transparent text-[var(--color-text-secondary)] hover:bg-white/[0.04] hover:text-white',
                      ].join(' ')}
                    >
                      <Icon
                        className={`h-4 w-4 shrink-0 ${
                          active ? 'text-[var(--zapp-orange)]' : 'text-[var(--color-text-muted)]'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </nav>

              <div className="rounded-xl border border-white/10 bg-[#12142d] p-3">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--zapp-yellow)]">
                  Active Scope
                </div>
                <div className="mt-1 text-xs font-bold text-white">
                  {BRANCH_OPTIONS.find((b) => b.id === branchId)?.shortName}
                </div>
                <div className="text-[11px] text-[var(--color-text-muted)]">
                  {DATE_RANGE_OPTIONS.find((d) => d.id === dateRange)?.label} · Simulated
                </div>
              </div>
            </aside>

            <div className="p-4 sm:p-6 lg:col-span-9">
              {activeTab === 'overview' && (
                <OverviewPanel branchId={branchId} dateRange={dateRange} />
              )}
              {activeTab === 'customers' && <CustomerIntelligencePanel />}
              {activeTab === 'assistant' && (
                <AiAssistantPanel branchId={branchId} dateRange={dateRange} />
              )}
              {activeTab === 'campaigns' && <CampaignAutomationPanel />}
              {activeTab === 'lifecycle' && <LifecycleAutomationPanel />}
              {activeTab === 'branches' && (
                <MultiBranchPanel
                  selectedBranchId={branchId}
                  dateRange={dateRange}
                  onSelectBranch={setBranchId}
                />
              )}
            </div>
          </div>
        </div>

        {/* 3. Centralized Owner Control Architecture */}
        <div className="flex flex-col gap-6 rounded-[var(--radius-lg)] border border-white/10 bg-[#0c0d21] p-5 sm:p-8">
          <SectionHeading
            eyebrow="Centralized Architecture"
            title="Complete Visibility."
            highlight="Centralized Control."
            description="Every physical venue connects into one central ZAPP management layer — unifying customer records, wallets, bookings, and reporting."
            accentColor="cyan"
          />

          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            {/* ZAPP Central Platform */}
            <div className="rounded-2xl border border-[var(--zapp-purple)]/50 bg-[#141736] p-5 lg:col-span-7">
              <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[var(--zapp-yellow)]">
                <Server className="h-4 w-4" aria-hidden="true" />
                <span>ZAPP CENTRAL PLATFORM</span>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {CENTRAL_PLATFORM_MODULES.map((mod) => (
                  <div
                    key={mod}
                    className="rounded-xl border border-white/10 bg-[#0a0b1d] px-3.5 py-2.5 text-xs font-semibold text-white"
                  >
                    {mod}
                  </div>
                ))}
              </div>
            </div>

            {/* Connector + Connected Branches */}
            <div className="flex flex-col gap-3 lg:col-span-5">
              <div className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--zapp-cyan)]">
                Connected Branches
              </div>
              {[
                { name: 'Ludhiana', badge: 'Existing Flagship', conceptual: false },
                { name: 'Future Branch 02', badge: 'Conceptual Example', conceptual: true },
                { name: 'Future Branch 03', badge: 'Conceptual Example', conceptual: true },
              ].map((b) => (
                <div
                  key={b.name}
                  className={[
                    'flex items-center justify-between gap-3 rounded-xl border px-4 py-3',
                    b.conceptual
                      ? 'border-white/10 bg-[#0d0e26]'
                      : 'border-[var(--zapp-orange)]/55 bg-[#1b1533]',
                  ].join(' ')}
                >
                  <div className="flex items-center gap-2.5">
                    <Building2
                      className={`h-4 w-4 ${
                        b.conceptual ? 'text-[var(--color-text-muted)]' : 'text-[var(--zapp-orange)]'
                      }`}
                      aria-hidden="true"
                    />
                    <span className="text-sm font-bold text-white">{b.name}</span>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-text-secondary)]">
                    {b.badge}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 4. AI-Powered Future Possibilities */}
        <div className="flex flex-col gap-6">
          <SectionHeading
            eyebrow="Future Intelligence Roadmap"
            title="AI-Powered Future"
            highlight="Possibilities."
            description="Proposed intelligent capabilities designed to mature alongside ZAPP’s connected data foundation — requiring suitable historical data, integrations, and implementation."
            accentColor="yellow"
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {AI_FUTURE_POSSIBILITIES.map((item, idx) => (
              <FeatureCard
                key={item.title}
                eyebrow={`0${idx + 1} · Future AI`}
                title={item.title}
                description={item.description}
                tag={item.tag}
                icon={POSSIBILITY_ICONS[idx % POSSIBILITY_ICONS.length]}
                accent={POSSIBILITY_ACCENTS[idx % POSSIBILITY_ACCENTS.length]}
              />
            ))}
          </div>
        </div>

        {/* 5. Business Impact Storytelling */}
        <div className="flex flex-col gap-6 rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[#0b0d1f] p-5 sm:p-8">
          <SectionHeading
            eyebrow="Business Impact"
            title="From Individual Visits to a"
            highlight="Connected Growth Engine."
            description="Five interconnected mechanisms through which the proposed platform supports sustainable, multi-location growth."
            accentColor="orange"
          />

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
            {GROWTH_ENGINE_DRIVERS.map((driver, idx) => (
              <motion.div
                key={driver.number}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.35,
                  delay: prefersReducedMotion ? 0 : idx * 0.05,
                }}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-white/10 bg-[#141732] p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[var(--zapp-orange)]">
                    {driver.number}
                  </span>
                  <Cpu className="h-4 w-4 text-[var(--zapp-purple-bright)]" aria-hidden="true" />
                </div>
                <div>
                  <h4 className="text-sm font-bold leading-snug text-white">{driver.title}</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                    {driver.mechanism}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 6. Final Transition to Phase 5 */}
        <div className="relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--zapp-orange)]/45 bg-gradient-to-br from-[#23123d] via-[#131533] to-[#0a0b1d] p-7 text-center sm:p-12">
          <div className="mx-auto flex max-w-2xl flex-col items-center gap-4">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--zapp-yellow)]">
              Ready for the Next Step
            </span>
            <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold leading-tight text-white sm:text-4xl">
              Technology Should Not Just Support Your Business. It Should Help You{' '}
              <span className="text-[var(--zapp-orange)]">Scale It.</span>
            </h3>
            <p className="max-w-[54ch] text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
              Build a smarter, more connected ZAPP experience today, with the foundation to grow across multiple locations tomorrow.
            </p>
            <div className="pt-2">
              <Button
                variant="primary"
                size="lg"
                onClick={() => scrollToSection('the-next-chapter')}
                rightIcon={<ArrowDown className="h-4 w-4" />}
              >
                Explore the Road Ahead
              </Button>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

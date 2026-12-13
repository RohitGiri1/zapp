import type { ReactNode } from 'react';
import {
  Award,
  ChevronLeft,
  Compass,
  Home,
  Ticket,
  User,
  Wifi,
} from 'lucide-react';
import type { AppScreenId } from '../../data/appDemoData';

export type BottomNavTab = 'home' | 'explore' | 'bookings' | 'rewards' | 'profile';

export interface AppPhoneFrameProps {
  activeScreen: AppScreenId;
  activeTab: BottomNavTab;
  canGoBack: boolean;
  screenTitle?: string;
  onSelectTab: (tab: BottomNavTab) => void;
  onBack: () => void;
  children: ReactNode;
}

const BOTTOM_TABS: { id: BottomNavTab; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'explore', label: 'Explore', icon: Compass },
  { id: 'bookings', label: 'Bookings', icon: Ticket },
  { id: 'rewards', label: 'Rewards', icon: Award },
  { id: 'profile', label: 'Profile', icon: User },
];

/**
 * Interactive dark-titanium smartphone chassis containing the simulated ZAPP
 * mobile application viewport, status bar, contextual back bar, and bottom nav.
 */
export function AppPhoneFrame({
  activeScreen,
  activeTab,
  canGoBack,
  screenTitle,
  onSelectTab,
  onBack,
  children,
}: AppPhoneFrameProps) {
  return (
    <div className="mx-auto w-full max-w-[23.5rem] rounded-[2.6rem] border-[3px] border-white/20 bg-[#070812] p-2.5 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.95),0_0_60px_-20px_rgba(142,32,202,0.55)]">
      <div className="flex h-[39rem] flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-[#0b0d1f] sm:h-[41.5rem]">
        {/* Device Status Bar */}
        <div className="flex shrink-0 items-center justify-between bg-[#080916] px-5 pb-2 pt-3 text-[11px] font-semibold text-white/90">
          <span className="font-mono">9:41</span>
          <div
            className="h-4 w-20 rounded-full bg-black ring-1 ring-white/10"
            aria-hidden="true"
          />
          <div className="flex items-center gap-1.5 text-white/80" aria-hidden="true">
            <Wifi className="h-3.5 w-3.5" />
            <span className="inline-block h-2.5 w-4 rounded-sm border border-white/70 p-[1px]">
              <span className="block h-full w-3/4 bg-emerald-400" />
            </span>
          </div>
        </div>

        {/* Contextual Back Bar when navigating subviews */}
        {canGoBack && activeScreen !== 'home' && (
          <div className="flex shrink-0 items-center justify-between border-b border-white/[0.08] bg-[#0b0d1f] px-3 py-2">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex min-h-9 items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold text-[var(--color-text-secondary)] transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back</span>
            </button>
            {screenTitle && (
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-white/85">
                {screenTitle}
              </span>
            )}
            <span className="w-12" aria-hidden="true" />
          </div>
        )}

        {/* Scrollable Screen Viewport */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-3.5">
          {children}
        </div>

        {/* Bottom App Navigation */}
        <nav
          aria-label="ZAPP Demo App Navigation"
          className="grid shrink-0 grid-cols-5 border-t border-white/10 bg-[#080916]/95 px-1 pb-2 pt-1.5 backdrop-blur-md"
        >
          {BOTTOM_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                aria-current={isActive ? 'page' : undefined}
                className={[
                  'flex min-h-11 flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 transition-colors cursor-pointer',
                  isActive
                    ? 'text-[var(--zapp-orange)]'
                    : 'text-[var(--color-text-muted)] hover:text-white',
                ].join(' ')}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span className="text-[10px] font-semibold tracking-tight">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}

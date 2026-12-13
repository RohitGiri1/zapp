import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Award,
  Bell,
  Check,
  Compass,
  Home,
  PartyPopper,
  Sparkles,
  User,
  Wallet,
} from 'lucide-react';
import { AppPhoneFrame, type BottomNavTab } from '../components/app-demo/AppPhoneFrame';
import { EventsScreen } from '../components/app-demo/screens/EventsScreen';
import { ExploreBookScreen } from '../components/app-demo/screens/ExploreBookScreen';
import { HomeScreen } from '../components/app-demo/screens/HomeScreen';
import { OffersScreen } from '../components/app-demo/screens/OffersScreen';
import { ProfileBookingsScreen } from '../components/app-demo/screens/ProfileBookingsScreen';
import { RewardsScreen } from '../components/app-demo/screens/RewardsScreen';
import { WalletScreen } from '../components/app-demo/screens/WalletScreen';
import { SectionWrapper } from '../components/layout/SectionWrapper';
import { SectionHeading } from '../components/ui/SectionHeading';
import {
  APP_STORY_CONTEXT,
  INITIAL_BOOKINGS,
  INITIAL_NOTIFICATIONS,
  INITIAL_TRANSACTIONS,
  type AppScreenId,
  type DemoBooking,
  type DemoNotification,
  type DemoTransaction,
  type RechargePlan,
} from '../data/appDemoData';

const FEATURE_TABS: { id: AppScreenId; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'wallet', label: 'Smart Wallet', icon: Wallet },
  { id: 'explore', label: 'Explore & Book', icon: Compass },
  { id: 'events', label: 'Party Planner', icon: PartyPopper },
  { id: 'rewards', label: 'Rewards', icon: Award },
  { id: 'offers', label: 'Offers & Alerts', icon: Bell },
  { id: 'profile', label: 'Profile & Tickets', icon: User },
];

const SCREEN_TITLES: Record<AppScreenId, string> = {
  home: 'Home',
  wallet: 'Smart Wallet',
  explore: 'Explore & Book',
  events: 'Party Planner',
  rewards: 'Rewards',
  offers: 'Offers & Alerts',
  profile: 'Profile & Tickets',
};

/**
 * Chapter 06: Interactive ZAPP Mobile App Prototype embedded directly in the
 * business proposal with synchronized feature storytelling.
 */
export function AppDemoSection() {
  const prefersReducedMotion = useReducedMotion();

  // Navigation & history stack inside phone
  const [history, setHistory] = useState<AppScreenId[]>(['home']);
  const [profileInitialView, setProfileInitialView] = useState<'bookings' | 'profile'>('profile');
  const [selectedAttractionId, setSelectedAttractionId] = useState<string | null>(null);

  // Interactive demo state preserved across all screens
  const [balance, setBalance] = useState<number>(2450);
  const [points, setPoints] = useState<number>(350);
  const [transactions, setTransactions] = useState<DemoTransaction[]>(INITIAL_TRANSACTIONS);
  const [bookings, setBookings] = useState<DemoBooking[]>(INITIAL_BOOKINGS);
  const [notifications, setNotifications] = useState<DemoNotification[]>(INITIAL_NOTIFICATIONS);
  const [redeemedRewardIds, setRedeemedRewardIds] = useState<string[]>([]);

  const activeScreen = history[history.length - 1];
  const unreadNotifications = notifications.filter((n) => !n.read).length;
  const activeContext = APP_STORY_CONTEXT[activeScreen];

  const activeBottomTab: BottomNavTab =
    activeScreen === 'profile'
      ? profileInitialView === 'bookings'
        ? 'bookings'
        : 'profile'
      : activeScreen === 'explore'
        ? 'explore'
        : activeScreen === 'rewards'
          ? 'rewards'
          : 'home';

  const navigateToScreen = (
    screen: AppScreenId,
    options?: { profileTab?: 'bookings' | 'profile'; attractionId?: string | null }
  ) => {
    if (options?.profileTab) {
      setProfileInitialView(options.profileTab);
    }
    setSelectedAttractionId(options?.attractionId ?? null);
    setHistory((prev) => (prev[prev.length - 1] === screen ? prev : [...prev, screen]));
  };

  const handleBottomTabSelect = (tab: BottomNavTab) => {
    if (tab === 'bookings') {
      navigateToScreen('profile', { profileTab: 'bookings' });
    } else if (tab === 'profile') {
      navigateToScreen('profile', { profileTab: 'profile' });
    } else if (tab === 'explore') {
      navigateToScreen('explore', { attractionId: null });
    } else if (tab === 'rewards') {
      navigateToScreen('rewards');
    } else {
      navigateToScreen('home');
    }
  };

  const handleBack = () => {
    setHistory((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev));
  };

  const handleCompleteRecharge = (plan: RechargePlan) => {
    setBalance((b) => b + plan.totalValue);
    if (plan.bonusPoints > 0) {
      setPoints((p) => p + plan.bonusPoints);
    }
    setTransactions((prev) => [
      {
        id: `tx-${Date.now()}`,
        title: `Simulated Recharge (${plan.badge})`,
        date: 'Just now',
        amountLabel: `+₹${plan.totalValue.toLocaleString('en-IN')}`,
        type: 'credit',
      },
      ...prev,
    ]);
  };

  const handleBookingConfirmed = (newBooking: DemoBooking) => {
    setBookings((prev) => [newBooking, ...prev]);
  };

  const handleRedeemProposedReward = (rewardId: string, cost: number) => {
    if (points < cost || redeemedRewardIds.includes(rewardId)) return;
    setPoints((p) => p - cost);
    setRedeemedRewardIds((prev) => [...prev, rewardId]);
  };

  const handleMarkRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <SectionWrapper
      id="experience-the-app"
      chapterNumber="06"
      surface="charcoal"
      ambientGlow="orange"
    >
      <div className="flex flex-col gap-8 lg:gap-12">
        <SectionHeading
          chapterNumber="06"
          eyebrow="Interactive Mobile Prototype"
          title="Meet Your New Digital"
          highlight="ZAPP."
          description="Everything your customers love about ZAPP. Now in their pocket. Explore the live interactive prototype below — tap inside the phone or switch modules."
          accentColor="orange"
        />

        {/* Mobile Feature Selector (compact, touch-friendly) */}
        <div className="flex flex-col gap-3 lg:hidden">
          <div
            className="flex flex-wrap gap-1.5"
            role="tablist"
            aria-label="Preview ZAPP App Screens"
          >
            {FEATURE_TABS.map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeScreen === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() =>
                    navigateToScreen(tab.id, {
                      profileTab: tab.id === 'profile' ? 'profile' : undefined,
                    })
                  }
                  className={[
                    'inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
                    isSelected
                      ? 'border-[var(--zapp-orange)] bg-[var(--zapp-orange)] text-white shadow-md'
                      : 'border-white/12 bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:text-white',
                  ].join(' ')}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0d0e26] p-4">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--zapp-yellow)]">
              {activeContext.shortLabel} · Business Impact
            </div>
            <p className="mt-1 text-sm font-bold text-white">{activeContext.headline}</p>
            <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-secondary)]">
              {activeContext.ownerValue}
            </p>
          </div>
        </div>

        {/* Desktop Split: Supporting Storytelling Left + Large Smartphone Right */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Desktop Context & Module Selector */}
          <div className="hidden flex-col gap-5 lg:col-span-5 lg:flex">
            <div
              className="grid grid-cols-2 gap-2"
              role="tablist"
              aria-label="ZAPP App Feature Modules"
            >
              {FEATURE_TABS.map((tab, idx) => {
                const Icon = tab.icon;
                const isSelected = activeScreen === tab.id;
                const isFullSpan = idx === FEATURE_TABS.length - 1;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() =>
                      navigateToScreen(tab.id, {
                        profileTab: tab.id === 'profile' ? 'profile' : undefined,
                      })
                    }
                    className={[
                      'flex min-h-12 items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-all cursor-pointer',
                      isFullSpan ? 'col-span-2' : '',
                      isSelected
                        ? 'border-[var(--zapp-orange)] bg-[var(--zapp-orange)]/18 text-white shadow-[0_0_22px_-8px_rgba(255,107,26,0.6)]'
                        : 'border-white/10 bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:border-white/25 hover:text-white',
                    ].join(' ')}
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        isSelected ? 'text-[var(--zapp-yellow)]' : 'text-[var(--zapp-purple-bright)]'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Synchronized Owner Value Card */}
            <motion.div
              key={activeContext.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22 }}
              className="flex flex-col gap-4 rounded-[var(--radius-lg)] border border-[var(--zapp-purple)]/45 bg-gradient-to-br from-[#171436] via-[#11132b] to-[#0b0d1f] p-6"
            >
              <div className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[var(--zapp-yellow)]/35 bg-[var(--zapp-yellow)]/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--zapp-yellow)]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{activeContext.shortLabel}</span>
              </div>

              <h3 className="text-xl font-bold leading-snug text-white">
                {activeContext.headline}
              </h3>

              <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
                {activeContext.ownerValue}
              </p>

              <ul className="flex flex-col gap-2 border-t border-white/10 pt-4">
                {activeContext.highlightPoints.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--color-text-secondary)]"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--zapp-orange)]"
                      aria-hidden="true"
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <p className="font-mono text-[11px] text-[var(--color-text-muted)]">
              Interactive frontend prototype with sample guest data — no live payments or backend connections.
            </p>
          </div>

          {/* Interactive Smartphone Device */}
          <div className="relative lg:col-span-7">
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35 blur-3xl sm:h-[28rem] sm:w-[28rem]"
              style={{
                background:
                  'radial-gradient(circle, rgba(142, 32, 202, 0.5) 0%, rgba(255, 107, 26, 0.25) 55%, transparent 75%)',
              }}
              aria-hidden="true"
            />

            <div className="relative z-10">
              <AppPhoneFrame
                activeScreen={activeScreen}
                activeTab={activeBottomTab}
                canGoBack={history.length > 1}
                screenTitle={SCREEN_TITLES[activeScreen]}
                onSelectTab={handleBottomTabSelect}
                onBack={handleBack}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${activeScreen}-${profileInitialView}-${selectedAttractionId ?? 'none'}`}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.16, ease: 'easeOut' }}
                  >
                    {activeScreen === 'home' && (
                      <HomeScreen
                        balance={balance}
                        points={points}
                        unreadNotifications={unreadNotifications}
                        upcomingBooking={bookings.find((b) => b.status === 'Upcoming')}
                        onNavigateScreen={(s) => navigateToScreen(s)}
                        onOpenAttraction={(attrId) =>
                          navigateToScreen('explore', { attractionId: attrId })
                        }
                        onOpenBookings={() =>
                          navigateToScreen('profile', { profileTab: 'bookings' })
                        }
                      />
                    )}

                    {activeScreen === 'wallet' && (
                      <WalletScreen
                        balance={balance}
                        points={points}
                        transactions={transactions}
                        onCompleteRecharge={handleCompleteRecharge}
                      />
                    )}

                    {activeScreen === 'explore' && (
                      <ExploreBookScreen
                        initialAttractionId={selectedAttractionId}
                        onBookingConfirmed={handleBookingConfirmed}
                      />
                    )}

                    {activeScreen === 'events' && <EventsScreen />}

                    {activeScreen === 'rewards' && (
                      <RewardsScreen
                        points={points}
                        redeemedRewardIds={redeemedRewardIds}
                        onRedeemProposedReward={handleRedeemProposedReward}
                      />
                    )}

                    {activeScreen === 'offers' && (
                      <OffersScreen
                        notifications={notifications}
                        onMarkRead={handleMarkRead}
                        onMarkAllRead={handleMarkAllRead}
                        onOpenEvents={() => navigateToScreen('events')}
                      />
                    )}

                    {activeScreen === 'profile' && (
                      <ProfileBookingsScreen
                        key={profileInitialView}
                        initialView={profileInitialView}
                        balance={balance}
                        points={points}
                        bookings={bookings}
                        transactions={transactions}
                        onExploreClick={() => navigateToScreen('explore')}
                      />
                    )}
                  </motion.div>
                </AnimatePresence>
              </AppPhoneFrame>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

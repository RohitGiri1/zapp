import {
  ArrowRight,
  Bell,
  Calendar,
  ChevronRight,
  PartyPopper,
  Sparkles,
  User,
  Wallet,
} from 'lucide-react';
import zappLogoLight from '../../../assets/zapp-logo-light.webp';
import {
  DEMO_ATTRACTIONS,
  type AppScreenId,
  type DemoBooking,
} from '../../../data/appDemoData';

export interface HomeScreenProps {
  balance: number;
  points: number;
  unreadNotifications: number;
  upcomingBooking?: DemoBooking;
  onNavigateScreen: (screen: AppScreenId) => void;
  onOpenAttraction: (attractionId: string) => void;
  onOpenBookings: () => void;
}

/**
 * Screen 1: Home hub inside the ZAPP interactive prototype.
 */
export function HomeScreen({
  balance,
  points,
  unreadNotifications,
  upcomingBooking,
  onNavigateScreen,
  onOpenAttraction,
  onOpenBookings,
}: HomeScreenProps) {
  return (
    <div className="flex flex-col gap-4 pb-2">
      {/* App Header */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <img
            src={zappLogoLight}
            alt="ZAPP"
            width={76}
            height={21}
            className="h-5 w-auto object-contain"
          />
          <div className="flex flex-col">
            <span className="text-xs font-bold leading-tight text-white">Hey, Alex!</span>
            <span className="font-mono text-[9px] text-[var(--color-text-muted)]">
              Ludhiana Park Member
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onNavigateScreen('offers')}
            aria-label={`Notifications, ${unreadNotifications} unread`}
            className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.05] text-white transition-colors hover:bg-white/10 cursor-pointer"
          >
            <Bell className="h-4 w-4" aria-hidden="true" />
            {unreadNotifications > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--zapp-orange)] px-1 font-mono text-[9px] font-bold text-white">
                {unreadNotifications}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => onNavigateScreen('profile')}
            aria-label="Open profile"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--zapp-purple)]/60 bg-[var(--zapp-purple)]/25 text-white transition-colors hover:bg-[var(--zapp-purple)]/40 cursor-pointer"
          >
            <User className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Wallet Summary Card */}
      <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#4c1873] via-[#761bcf] to-[#2088c8]/80 p-4 shadow-lg">
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-white/80">
              Available ZAPP Balance
            </span>
            <div className="mt-0.5 font-[family-name:var(--font-display)] text-2xl font-bold text-white">
              ₹{balance.toLocaleString('en-IN')}
            </div>
          </div>

          <div className="rounded-full border border-white/20 bg-black/25 px-2.5 py-1 text-right">
            <span className="font-mono text-[10px] font-semibold text-[var(--zapp-yellow)]">
              {points} PTS
            </span>
          </div>
        </div>

        <div className="mt-3.5 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigateScreen('wallet')}
            className="inline-flex min-h-9 flex-1 items-center justify-center gap-1.5 rounded-full bg-[var(--zapp-orange)] px-3 py-1.5 text-xs font-bold text-white shadow-md transition-colors hover:bg-[var(--zapp-orange-soft)] cursor-pointer"
          >
            <Wallet className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Recharge</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigateScreen('wallet')}
            className="inline-flex min-h-9 items-center justify-center gap-1 rounded-full border border-white/25 bg-black/25 px-3 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-black/40 cursor-pointer"
          >
            <span>Transactions</span>
            <ChevronRight className="h-3 w-3" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Hero Promotional Banner */}
      <div className="relative overflow-hidden rounded-2xl border border-[var(--zapp-orange)]/40 bg-gradient-to-r from-[#1c1338] via-[#17183a] to-[#261428] p-4">
        <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-[var(--zapp-yellow)]">
          ZAPP Adventureverse
        </span>
        <h4 className="mt-1 font-[family-name:var(--font-display)] text-base font-bold leading-snug text-white">
          YOUR NEXT ADVENTURE STARTS HERE
        </h4>
        <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
          Discover exciting experiences waiting for you.
        </p>
        <button
          type="button"
          onClick={() => onNavigateScreen('explore')}
          className="mt-3 inline-flex min-h-9 items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-[#070815] transition-opacity hover:opacity-90 cursor-pointer"
        >
          <span>Explore Activities</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Upcoming Booking Preview */}
      {upcomingBooking && (
        <button
          type="button"
          onClick={onOpenBookings}
          className="flex w-full items-center justify-between gap-3 rounded-2xl border border-[var(--zapp-cyan)]/35 bg-[var(--zapp-cyan)]/10 p-3 text-left transition-colors hover:bg-[var(--zapp-cyan)]/15 cursor-pointer"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--zapp-cyan)]/20 text-[var(--zapp-cyan)]">
              <Calendar className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="font-mono text-[9px] font-semibold uppercase tracking-wider text-[var(--zapp-cyan)]">
                Upcoming Visit
              </div>
              <div className="truncate text-xs font-bold text-white">
                {upcomingBooking.attractionName} · {upcomingBooking.dateLabel}
              </div>
            </div>
          </div>
          <ChevronRight className="h-4 w-4 shrink-0 text-white/70" aria-hidden="true" />
        </button>
      )}

      {/* Featured Attractions */}
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <h5 className="text-xs font-bold uppercase tracking-wider text-white">
            Featured Attractions
          </h5>
          <button
            type="button"
            onClick={() => onNavigateScreen('explore')}
            className="text-[11px] font-semibold text-[var(--zapp-orange)] hover:underline cursor-pointer"
          >
            See all
          </button>
        </div>

        <div className="flex flex-col gap-2.5">
          {DEMO_ATTRACTIONS.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#141732] p-2.5"
            >
              <img
                src={item.image}
                alt={item.name}
                loading="lazy"
                className="h-16 w-16 shrink-0 rounded-xl object-cover"
              />
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <h6 className="truncate text-xs font-bold text-white">{item.name}</h6>
                <p className="line-clamp-2 text-[11px] leading-snug text-[var(--color-text-secondary)]">
                  {item.tagline}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenAttraction(item.id)}
                className="min-h-8 shrink-0 rounded-full bg-[var(--zapp-purple)] px-3 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-[var(--zapp-purple-bright)] cursor-pointer"
              >
                Explore
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Exclusive For You + Party Shortcut */}
      <div className="flex flex-col gap-2.5">
        <div className="rounded-2xl border border-[var(--zapp-yellow)]/35 bg-[#1b1633] p-3.5">
          <div className="flex items-center gap-1.5 font-mono text-[9px] font-semibold uppercase tracking-widest text-[var(--zapp-yellow)]">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            <span>EXCLUSIVE FOR YOU</span>
          </div>
          <div className="mt-1 text-sm font-bold text-white">Weekend Adventure Pass</div>
          <p className="mt-0.5 text-[11px] text-[var(--color-text-secondary)]">
            Get extra game credits on eligible recharges.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigateScreen('events')}
          className="flex w-full items-center justify-between gap-3 rounded-2xl border border-[var(--zapp-orange)]/40 bg-gradient-to-r from-[#281529] to-[#191538] p-3.5 text-left transition-colors hover:border-[var(--zapp-orange)] cursor-pointer"
        >
          <div className="flex items-center gap-2.5">
            <PartyPopper className="h-5 w-5 shrink-0 text-[var(--zapp-orange)]" aria-hidden="true" />
            <div>
              <div className="text-xs font-bold text-white">Plan a Birthday or Team Party</div>
              <div className="text-[11px] text-[var(--color-text-secondary)]">
                Customize packages &amp; send enquiry
              </div>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-[var(--zapp-orange)]" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

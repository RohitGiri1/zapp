import { Bell, Check, CheckCheck, Gift, PartyPopper, Sparkles } from 'lucide-react';
import type { DemoNotification } from '../../../data/appDemoData';

export interface OffersScreenProps {
  notifications: DemoNotification[];
  onMarkRead: (id: string) => void;
  onMarkAllRead: () => void;
  onOpenEvents: () => void;
}

const CATEGORY_COLORS: Record<DemoNotification['category'], string> = {
  'BIRTHDAY SPECIAL': 'text-[var(--zapp-yellow)] bg-[var(--zapp-yellow)]/15 border-[var(--zapp-yellow)]/35',
  'WEEKEND OFFER': 'text-[var(--zapp-orange)] bg-[var(--zapp-orange)]/15 border-[var(--zapp-orange)]/35',
  'COMEBACK OFFER': 'text-[var(--zapp-purple-bright)] bg-[var(--zapp-purple)]/20 border-[var(--zapp-purple)]/40',
  'NEW EXPERIENCE': 'text-[var(--zapp-cyan)] bg-[var(--zapp-cyan)]/15 border-[var(--zapp-cyan)]/35',
};

/**
 * Screen 6: Proposed Personalized Offers & Notification Center.
 */
export function OffersScreen({
  notifications,
  onMarkRead,
  onMarkAllRead,
  onOpenEvents,
}: OffersScreenProps) {
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="flex flex-col gap-3.5 pb-2">
      <div>
        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--zapp-purple-bright)]">
          Proposed Engagement Capabilities
        </span>
        <h4 className="mt-0.5 font-[family-name:var(--font-display)] text-lg font-bold leading-tight text-white">
          ZAPP Knows How to Bring the Fun Back.
        </h4>
      </div>

      {/* Featured Birthday Offer Card */}
      <div className="relative overflow-hidden rounded-2xl border border-[var(--zapp-yellow)]/45 bg-gradient-to-br from-[#3d1680] via-[#6e1cb3] to-[#ff6b1a]/80 p-4 text-white">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1 rounded-full bg-black/30 px-2.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-[var(--zapp-yellow)]">
            <Gift className="h-3 w-3" aria-hidden="true" />
            <span>Example Birthday Offer</span>
          </span>
          <PartyPopper className="h-5 w-5 text-[var(--zapp-yellow)]" aria-hidden="true" />
        </div>
        <div className="mt-2 text-sm font-bold">
          Your special month deserves a special celebration!
        </div>
        <p className="mt-0.5 text-[11px] text-white/90">
          Celebrate at ZAPP with dedicated party zones &amp; bonus play perks.
        </p>
        <button
          type="button"
          onClick={onOpenEvents}
          className="mt-3 min-h-8 rounded-full bg-white px-3.5 py-1 text-[11px] font-bold text-[#070815] cursor-pointer"
        >
          Preview Party Planner
        </button>
      </div>

      {/* Notification Controls */}
      <div className="flex items-center justify-between pt-1">
        <div className="flex items-center gap-1.5 text-xs font-bold text-white">
          <Bell className="h-3.5 w-3.5 text-[var(--zapp-orange)]" aria-hidden="true" />
          <span>Notifications ({unreadCount} unread)</span>
        </div>

        {unreadCount > 0 && (
          <button
            type="button"
            onClick={onMarkAllRead}
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--zapp-cyan)] hover:underline cursor-pointer"
          >
            <CheckCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Mark all read</span>
          </button>
        )}
      </div>

      {/* Notification Cards */}
      <div className="flex flex-col gap-2.5">
        {notifications.map((notif) => (
          <div
            key={notif.id}
            className={[
              'flex flex-col gap-2 rounded-2xl border p-3 transition-colors',
              notif.read
                ? 'border-white/8 bg-[#141732]/65'
                : 'border-[var(--zapp-orange)]/45 bg-[#17193a]',
            ].join(' ')}
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className={`rounded-full border px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider ${CATEGORY_COLORS[notif.category]}`}
              >
                {notif.category}
              </span>
              <span className="font-mono text-[10px] text-[var(--color-text-muted)]">
                {notif.timeAgo}
              </span>
            </div>

            <div>
              <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                {!notif.read && (
                  <span
                    className="h-2 w-2 shrink-0 rounded-full bg-[var(--zapp-orange)]"
                    aria-label="Unread"
                  />
                )}
                <span>{notif.title}</span>
              </div>
              <p className="mt-0.5 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                {notif.message}
              </p>
            </div>

            <div className="flex justify-end">
              {notif.read ? (
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-300">
                  <Check className="h-3 w-3" aria-hidden="true" />
                  Read
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => onMarkRead(notif.id)}
                  className="min-h-8 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold text-white hover:bg-white/15 cursor-pointer"
                >
                  Mark as read
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-1.5 text-[10px] text-[var(--color-text-muted)]">
        <Sparkles className="h-3 w-3 shrink-0 text-[var(--zapp-purple-bright)]" aria-hidden="true" />
        <span>Proposed automated outreach workflows — powered in Phase 4.</span>
      </div>
    </div>
  );
}

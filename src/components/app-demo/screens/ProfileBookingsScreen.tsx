import { useState } from 'react';
import {
  Calendar,
  HelpCircle,
  Mail,
  MapPin,
  Phone,
  QrCode,
  SlidersHorizontal,
  Ticket,
  User,
} from 'lucide-react';
import type { DemoBooking, DemoTransaction } from '../../../data/appDemoData';
import { ZAPP_BRAND } from '../../../data/brand';
import { DemoQrCode } from '../DemoQrCode';

export interface ProfileBookingsScreenProps {
  initialView: 'bookings' | 'profile';
  balance: number;
  points: number;
  bookings: DemoBooking[];
  transactions: DemoTransaction[];
  onExploreClick: () => void;
}

/**
 * Screen 7: Customer Profile, Saved Preferences, Visit/Booking History & Digital Ticket Preview.
 */
export function ProfileBookingsScreen({
  initialView,
  balance,
  points,
  bookings,
  transactions,
  onExploreClick,
}: ProfileBookingsScreenProps) {
  const [view, setView] = useState<'bookings' | 'profile'>(initialView);
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(
    bookings[0]?.id ?? null
  );
  const [favoriteZones, setFavoriteZones] = useState<string[]>([
    'Trampoline',
    'Bowling',
    'VR Games',
  ]);

  const togglePreference = (zone: string) => {
    setFavoriteZones((prev) =>
      prev.includes(zone) ? prev.filter((z) => z !== zone) : [...prev, zone]
    );
  };

  const upcomingBookings = bookings.filter((b) => b.status === 'Upcoming');
  const pastBookings = bookings.filter((b) => b.status === 'Completed');

  return (
    <div className="flex flex-col gap-3.5 pb-2">
      {/* Segmented Switcher */}
      <div className="grid grid-cols-2 gap-1 rounded-full border border-white/12 bg-[#080916] p-1">
        <button
          type="button"
          onClick={() => setView('bookings')}
          className={[
            'min-h-9 rounded-full py-1.5 text-xs font-bold transition-colors cursor-pointer',
            view === 'bookings'
              ? 'bg-[var(--zapp-purple)] text-white'
              : 'text-[var(--color-text-muted)] hover:text-white',
          ].join(' ')}
        >
          My Bookings ({bookings.length})
        </button>
        <button
          type="button"
          onClick={() => setView('profile')}
          className={[
            'min-h-9 rounded-full py-1.5 text-xs font-bold transition-colors cursor-pointer',
            view === 'profile'
              ? 'bg-[var(--zapp-purple)] text-white'
              : 'text-[var(--color-text-muted)] hover:text-white',
          ].join(' ')}
        >
          Profile
        </button>
      </div>

      {view === 'bookings' ? (
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-white">Upcoming Bookings</h4>
            <button
              type="button"
              onClick={onExploreClick}
              className="text-[11px] font-semibold text-[var(--zapp-orange)] hover:underline cursor-pointer"
            >
              + Book New
            </button>
          </div>

          {upcomingBookings.map((bk) => {
            const isExpanded = selectedTicketId === bk.id;
            return (
              <div
                key={bk.id}
                className="flex flex-col gap-2.5 rounded-2xl border border-[var(--zapp-cyan)]/40 bg-[#141732] p-3.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-mono text-[9px] font-semibold uppercase tracking-wider text-[var(--zapp-cyan)]">
                      Upcoming · {bk.ticketCode}
                    </span>
                    <div className="text-sm font-bold text-white">{bk.attractionName}</div>
                    <div className="mt-0.5 flex items-center gap-1.5 text-xs text-[var(--color-text-secondary)]">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {bk.dateLabel} · {bk.slotLabel} · {bk.visitors} Guests
                      </span>
                    </div>
                  </div>
                  <Ticket className="h-5 w-5 shrink-0 text-[var(--zapp-yellow)]" aria-hidden="true" />
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedTicketId(isExpanded ? null : bk.id)}
                  className="inline-flex min-h-8 w-fit items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold text-white hover:bg-white/10 cursor-pointer"
                >
                  <QrCode className="h-3.5 w-3.5 text-[var(--zapp-yellow)]" aria-hidden="true" />
                  <span>{isExpanded ? 'Hide Digital Ticket' : 'Preview Digital Ticket'}</span>
                </button>

                {isExpanded && (
                  <div className="flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-[#080916] p-3 text-center">
                    <DemoQrCode size={88} />
                    <span className="font-mono text-[11px] font-bold text-[var(--zapp-yellow)]">
                      {bk.ticketCode}
                    </span>
                    <span className="text-[10px] text-[var(--color-text-muted)]">
                      Sample Digital Entry Pass · Scan at ZAPP Counter
                    </span>
                  </div>
                )}
              </div>
            );
          })}

          {/* Previous Visits */}
          <h4 className="pt-1 text-sm font-bold text-white">Previous Visits</h4>
          {pastBookings.map((bk) => (
            <div
              key={bk.id}
              className="flex items-center justify-between gap-2 rounded-2xl border border-white/8 bg-[#141732]/70 p-3"
            >
              <div>
                <div className="text-xs font-bold text-white">{bk.attractionName}</div>
                <div className="text-[11px] text-[var(--color-text-muted)]">
                  {bk.dateLabel} · {bk.visitors} Guests
                </div>
              </div>
              <span className="rounded-full bg-white/8 px-2.5 py-0.5 font-mono text-[10px] text-[var(--color-text-secondary)]">
                Completed
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {/* Customer Identity Card */}
          <div className="flex items-center gap-3 rounded-2xl border border-[var(--zapp-purple)]/45 bg-gradient-to-r from-[#1c1338] to-[#141732] p-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[var(--zapp-yellow)]/50 bg-[var(--zapp-purple)]/30 text-white">
              <User className="h-6 w-6" aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-sm font-bold text-white">Alex Sharma</div>
              <div className="font-mono text-[10px] text-[var(--zapp-yellow)]">
                ZAPP-LDH-2048 · Weekend Explorer
              </div>
              <div className="mt-0.5 text-[11px] text-[var(--color-text-secondary)]">
                Wallet ₹{balance.toLocaleString('en-IN')} · {points} Points
              </div>
            </div>
          </div>

          {/* Saved Preferences */}
          <div className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-[#141732] p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-white">
              <SlidersHorizontal className="h-3.5 w-3.5 text-[var(--zapp-cyan)]" aria-hidden="true" />
              <span>Saved Preferences</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {['Trampoline', 'Bowling', 'VR Games', 'Arcade', 'Cricket', 'Parties'].map(
                (zone) => {
                  const active = favoriteZones.includes(zone);
                  return (
                    <button
                      key={zone}
                      type="button"
                      onClick={() => togglePreference(zone)}
                      className={[
                        'rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer',
                        active
                          ? 'border-[var(--zapp-orange)] bg-[var(--zapp-orange)]/20 text-white'
                          : 'border-white/10 bg-[#0b0d1f] text-[var(--color-text-muted)]',
                      ].join(' ')}
                    >
                      {zone}
                    </button>
                  );
                }
              )}
            </div>
          </div>

          {/* Transaction & Visit Snapshot */}
          <div className="flex flex-col gap-1.5 rounded-2xl border border-white/10 bg-[#141732] p-3.5">
            <div className="text-xs font-bold text-white">Recent Account Activity</div>
            {transactions.slice(0, 3).map((tx) => (
              <div
                key={tx.id}
                className="flex items-center justify-between text-[11px] text-[var(--color-text-secondary)]"
              >
                <span className="truncate pr-2">{tx.title}</span>
                <span className="shrink-0 font-mono text-white">{tx.amountLabel}</span>
              </div>
            ))}
          </div>

          {/* Help & Park Support */}
          <div className="flex flex-col gap-1.5 rounded-2xl border border-white/10 bg-[#141732] p-3.5 text-xs">
            <div className="flex items-center gap-1.5 font-bold text-white">
              <HelpCircle className="h-3.5 w-3.5 text-[var(--zapp-yellow)]" aria-hidden="true" />
              <span>Help &amp; Park Support</span>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-[var(--color-text-secondary)]">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--zapp-cyan)]" aria-hidden="true" />
              <span>{ZAPP_BRAND.city} · {ZAPP_BRAND.hours}</span>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-[var(--color-text-secondary)]">
              <Phone className="h-3.5 w-3.5 shrink-0 text-[var(--zapp-orange)]" aria-hidden="true" />
              <span>{ZAPP_BRAND.contactPhone}</span>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-[var(--color-text-secondary)]">
              <Mail className="h-3.5 w-3.5 shrink-0 text-[var(--zapp-purple-bright)]" aria-hidden="true" />
              <span>{ZAPP_BRAND.contactEmail}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

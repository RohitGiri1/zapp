import { useState } from 'react';
import {
  Calendar,
  Check,
  CheckCircle2,
  ChevronLeft,
  Clock,
  Minus,
  Plus,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  DEMO_ATTRACTIONS,
  type DemoAttraction,
  type DemoBooking,
} from '../../../data/appDemoData';
import { DemoQrCode } from '../DemoQrCode';

export interface ExploreBookScreenProps {
  initialAttractionId?: string | null;
  onBookingConfirmed: (booking: DemoBooking) => void;
}

type BookingView = 'list' | 'detail' | 'date' | 'slot' | 'guests' | 'summary' | 'ticket';

const SAMPLE_DATES = ['This Saturday', 'This Sunday', 'Next Friday', 'Next Saturday'];
const SAMPLE_SLOTS = ['12:30 PM', '03:00 PM', '05:30 PM', '07:30 PM'];

/**
 * Screen 3: Interactive Attraction Discovery & 6-Step Booking Flow with
 * simulated QR ticket generation.
 */
export function ExploreBookScreen({
  initialAttractionId,
  onBookingConfirmed,
}: ExploreBookScreenProps) {
  const preselected = initialAttractionId
    ? DEMO_ATTRACTIONS.find((a) => a.id === initialAttractionId) ?? null
    : null;

  const [view, setView] = useState<BookingView>(preselected ? 'detail' : 'list');
  const [selectedAttraction, setSelectedAttraction] = useState<DemoAttraction | null>(
    preselected
  );
  const [visitDate, setVisitDate] = useState<string>(SAMPLE_DATES[0]);
  const [timeSlot, setTimeSlot] = useState<string>(SAMPLE_SLOTS[2]);
  const [visitors, setVisitors] = useState<number>(2);
  const [confirmedTicket, setConfirmedTicket] = useState<DemoBooking | null>(null);

  const openDetail = (attraction: DemoAttraction) => {
    setSelectedAttraction(attraction);
    setView('detail');
  };

  const handleConfirmBooking = () => {
    if (!selectedAttraction) return;
    const code = `ZAPP-${selectedAttraction.id.slice(0, 4).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const newBooking: DemoBooking = {
      id: `bk-${Date.now()}`,
      attractionName: selectedAttraction.name,
      dateLabel: visitDate,
      slotLabel: `${timeSlot} (Sample)`,
      visitors,
      status: 'Upcoming',
      ticketCode: code,
      estimatedTotal: `${selectedAttraction.priceNote} × ${visitors}`,
    };
    setConfirmedTicket(newBooking);
    onBookingConfirmed(newBooking);
    setView('ticket');
  };

  return (
    <div className="flex flex-col gap-3.5 pb-2">
      <div>
        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--zapp-cyan)]">
          Explore &amp; Book · Sample Availability
        </span>
        <h4 className="mt-0.5 font-[family-name:var(--font-display)] text-lg font-bold leading-tight text-white">
          Choose Your Next Adventure.
        </h4>
      </div>

      {/* Step 1: Attraction List */}
      {view === 'list' && (
        <div className="flex flex-col gap-3">
          {DEMO_ATTRACTIONS.map((item) => (
            <div
              key={item.id}
              className="overflow-hidden rounded-2xl border border-white/10 bg-[#141732]"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d1f] via-transparent to-transparent" />
                <span className="absolute right-2.5 top-2.5 rounded-full bg-black/75 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--zapp-yellow)]">
                  {item.priceNote}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 p-3">
                <div className="min-w-0">
                  <h5 className="truncate text-sm font-bold text-white">{item.name}</h5>
                  <p className="truncate text-[11px] text-[var(--color-text-secondary)]">
                    {item.tagline}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openDetail(item)}
                  className="min-h-9 shrink-0 rounded-full bg-[var(--zapp-orange)] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[var(--zapp-orange-soft)] cursor-pointer"
                >
                  Book
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Detailed Attraction View */}
      {view === 'detail' && selectedAttraction && (
        <div className="flex flex-col gap-3">
          <button
            type="button"
            onClick={() => setView('list')}
            className="inline-flex w-fit items-center gap-1 text-xs font-semibold text-[var(--color-text-secondary)] hover:text-white cursor-pointer"
          >
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All Attractions</span>
          </button>

          <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#141732]">
            <div className="relative aspect-[16/10] w-full">
              <img
                src={selectedAttraction.image}
                alt={selectedAttraction.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141732] via-transparent to-transparent" />
              <span className="absolute bottom-2.5 left-3 rounded-full border border-white/15 bg-black/75 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--zapp-yellow)]">
                {selectedAttraction.priceSource} · {selectedAttraction.priceNote}
              </span>
            </div>

            <div className="flex flex-col gap-3 p-3.5">
              <div>
                <h5 className="text-base font-bold text-white">{selectedAttraction.name}</h5>
                <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                  {selectedAttraction.description}
                </p>
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-text-muted)]">
                  Experience Highlights
                </span>
                <ul className="flex flex-col gap-1">
                  {selectedAttraction.highlights.map((hl) => (
                    <li
                      key={hl}
                      className="flex items-center gap-2 text-xs text-[var(--color-text-secondary)]"
                    >
                      <Check className="h-3.5 w-3.5 shrink-0 text-[var(--zapp-orange)]" aria-hidden="true" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => setView('date')}
                className="min-h-10 w-full rounded-full bg-[var(--zapp-orange)] px-4 py-2 text-xs font-bold text-white hover:bg-[var(--zapp-orange-soft)] cursor-pointer"
              >
                Book Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Step 2: Choose Visit Date */}
      {view === 'date' && selectedAttraction && (
        <div className="flex flex-col gap-3 rounded-2xl border border-white/12 bg-[#141732] p-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-semibold text-[var(--zapp-yellow)]">
              STEP 2 OF 5 · VISIT DATE
            </span>
            <button
              type="button"
              onClick={() => setView('detail')}
              className="text-[11px] text-[var(--color-text-muted)] hover:text-white cursor-pointer"
            >
              Back
            </button>
          </div>
          <h5 className="text-sm font-bold text-white">{selectedAttraction.name}</h5>
          <div className="grid grid-cols-2 gap-2">
            {SAMPLE_DATES.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setVisitDate(d)}
                className={[
                  'flex min-h-11 items-center justify-center gap-1.5 rounded-xl border px-2 py-2 text-xs font-semibold transition-colors cursor-pointer',
                  visitDate === d
                    ? 'border-[var(--zapp-orange)] bg-[var(--zapp-orange)]/20 text-white'
                    : 'border-white/10 bg-[#0b0d1f] text-[var(--color-text-secondary)]',
                ].join(' ')}
              >
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{d}</span>
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setView('slot')}
            className="min-h-10 w-full rounded-full bg-[var(--zapp-orange)] py-2 text-xs font-bold text-white cursor-pointer"
          >
            Continue to Time Slot
          </button>
        </div>
      )}

      {/* Step 3: Select Time Slot */}
      {view === 'slot' && selectedAttraction && (
        <div className="flex flex-col gap-3 rounded-2xl border border-white/12 bg-[#141732] p-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-semibold text-[var(--zapp-yellow)]">
              STEP 3 OF 5 · SAMPLE SLOTS
            </span>
            <button
              type="button"
              onClick={() => setView('date')}
              className="text-[11px] text-[var(--color-text-muted)] hover:text-white cursor-pointer"
            >
              Back
            </button>
          </div>
          <p className="text-[11px] text-[var(--color-text-muted)]">
            Sample availability shown for {visitDate} (demo only).
          </p>
          <div className="grid grid-cols-2 gap-2">
            {SAMPLE_SLOTS.map((slot) => (
              <button
                key={slot}
                type="button"
                onClick={() => setTimeSlot(slot)}
                className={[
                  'flex min-h-11 items-center justify-center gap-1.5 rounded-xl border px-2 py-2 text-xs font-semibold transition-colors cursor-pointer',
                  timeSlot === slot
                    ? 'border-[var(--zapp-purple)] bg-[var(--zapp-purple)]/25 text-white'
                    : 'border-white/10 bg-[#0b0d1f] text-[var(--color-text-secondary)]',
                ].join(' ')}
              >
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{slot}</span>
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setView('guests')}
            className="min-h-10 w-full rounded-full bg-[var(--zapp-orange)] py-2 text-xs font-bold text-white cursor-pointer"
          >
            Continue to Visitors
          </button>
        </div>
      )}

      {/* Step 4: Visitor Quantity */}
      {view === 'guests' && selectedAttraction && (
        <div className="flex flex-col gap-3 rounded-2xl border border-white/12 bg-[#141732] p-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-semibold text-[var(--zapp-yellow)]">
              STEP 4 OF 5 · VISITORS
            </span>
            <button
              type="button"
              onClick={() => setView('slot')}
              className="text-[11px] text-[var(--color-text-muted)] hover:text-white cursor-pointer"
            >
              Back
            </button>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#0b0d1f] p-3.5">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-[var(--zapp-cyan)]" aria-hidden="true" />
              <span className="text-xs font-bold text-white">Total Guests</span>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setVisitors((v) => Math.max(1, v - 1))}
                aria-label="Decrease visitors"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white cursor-pointer"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-6 text-center font-mono text-sm font-bold text-white">
                {visitors}
              </span>
              <button
                type="button"
                onClick={() => setVisitors((v) => Math.min(10, v + 1))}
                aria-label="Increase visitors"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setView('summary')}
            className="min-h-10 w-full rounded-full bg-[var(--zapp-orange)] py-2 text-xs font-bold text-white cursor-pointer"
          >
            Review Summary
          </button>
        </div>
      )}

      {/* Step 5: Booking Summary */}
      {view === 'summary' && selectedAttraction && (
        <div className="flex flex-col gap-3 rounded-2xl border border-[var(--zapp-purple)]/50 bg-[#141732] p-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-semibold text-[var(--zapp-yellow)]">
              STEP 5 OF 5 · SUMMARY
            </span>
            <button
              type="button"
              onClick={() => setView('guests')}
              className="text-[11px] text-[var(--color-text-muted)] hover:text-white cursor-pointer"
            >
              Edit
            </button>
          </div>

          <div className="flex flex-col gap-1.5 rounded-xl bg-black/30 p-3 text-xs">
            <div className="flex justify-between">
              <span className="text-[var(--color-text-muted)]">Experience</span>
              <span className="font-bold text-white">{selectedAttraction.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--color-text-muted)]">Date</span>
              <span className="font-semibold text-white">{visitDate}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--color-text-muted)]">Time Slot</span>
              <span className="font-semibold text-white">{timeSlot} (Sample)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--color-text-muted)]">Visitors</span>
              <span className="font-semibold text-white">{visitors} Guests</span>
            </div>
            <div className="flex justify-between border-t border-white/10 pt-1.5">
              <span className="text-[var(--color-text-muted)]">Reference Rate</span>
              <span className="font-bold text-[var(--zapp-yellow)]">
                {selectedAttraction.priceNote} × {visitors}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleConfirmBooking}
            className="min-h-10 w-full rounded-full bg-[var(--zapp-orange)] py-2 text-xs font-bold text-white hover:bg-[var(--zapp-orange-soft)] cursor-pointer"
          >
            Generate Demo Ticket
          </button>
        </div>
      )}

      {/* Step 6: Visual Demo Ticket with QR */}
      {view === 'ticket' && confirmedTicket && (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-emerald-400/45 bg-gradient-to-b from-[#172338] to-[#111328] p-4 text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 font-mono text-[10px] font-semibold text-emerald-300">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>DEMO TICKET CONFIRMED</span>
          </div>

          <div className="text-sm font-bold text-white">{confirmedTicket.attractionName}</div>
          <div className="text-xs text-[var(--color-text-secondary)]">
            {confirmedTicket.dateLabel} · {confirmedTicket.slotLabel} ·{' '}
            {confirmedTicket.visitors} Guests
          </div>

          <DemoQrCode size={96} />

          <div className="font-mono text-xs font-bold tracking-wider text-[var(--zapp-yellow)]">
            {confirmedTicket.ticketCode}
          </div>

          <div className="flex items-center gap-1 text-[11px] text-[var(--color-text-muted)]">
            <Sparkles className="h-3 w-3 text-[var(--zapp-orange)]" aria-hidden="true" />
            <span>Saved to your Bookings tab (simulated)</span>
          </div>

          <button
            type="button"
            onClick={() => setView('list')}
            className="min-h-9 rounded-full border border-white/20 px-4 py-1.5 text-xs font-semibold text-white hover:bg-white/10 cursor-pointer"
          >
            Book Another Activity
          </button>
        </div>
      )}
    </div>
  );
}

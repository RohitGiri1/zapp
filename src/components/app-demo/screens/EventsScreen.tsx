import { useRef, useState } from 'react';
import {
  Calendar,
  Check,
  CheckCircle2,
  Minus,
  PartyPopper,
  Plus,
  Sparkles,
  Users,
} from 'lucide-react';

const EVENT_CATEGORIES = [
  'Birthday Parties',
  'Kitty Parties',
  'Corporate Events',
  'Group Celebrations',
  'Special Occasions',
] as const;

const FOOD_ADDONS = [
  'Welcome Drinks & Snacks',
  'Food Court Party Platter',
  'Dedicated Cake Setup',
  'Extended Arcade Credits',
] as const;

const DECOR_OPTIONS = [
  'Standard ZAPP Zone Setup',
  'Custom Neon Theme Decor',
  'No Extra Decor Needed',
] as const;

/**
 * Screen 4: Party & Event Planner customization and demo enquiry experience.
 */
export function EventsScreen() {
  const formRef = useRef<HTMLDivElement>(null);
  const [category, setCategory] = useState<string>(EVENT_CATEGORIES[0]);
  const [eventDate, setEventDate] = useState<string>('Next Saturday');
  const [guestCount, setGuestCount] = useState<number>(20);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([
    FOOD_ADDONS[0],
    FOOD_ADDONS[2],
  ]);
  const [decorOption, setDecorOption] = useState<string>(DECOR_OPTIONS[1]);
  const [submitted, setSubmitted] = useState<boolean>(false);

  const toggleAddon = (addon: string) => {
    setSelectedAddons((prev) =>
      prev.includes(addon) ? prev.filter((item) => item !== addon) : [...prev, addon]
    );
  };

  return (
    <div className="flex flex-col gap-3.5 pb-2">
      <div>
        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--zapp-orange)]">
          Celebrations &amp; Groups
        </span>
        <h4 className="mt-0.5 font-[family-name:var(--font-display)] text-lg font-bold leading-tight text-white">
          Make Every Celebration a ZAPP Celebration.
        </h4>
      </div>

      {/* Birthday Promotional Banner */}
      <div className="relative overflow-hidden rounded-2xl border border-[var(--zapp-yellow)]/40 bg-gradient-to-br from-[#4c1873] via-[#8e20ca] to-[#ff6b1a]/85 p-4 text-white shadow-lg">
        <div className="flex items-center gap-1.5 font-mono text-[9px] font-semibold uppercase tracking-widest text-[var(--zapp-yellow)]">
          <PartyPopper className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Celebration Spotlight</span>
        </div>
        <h5 className="mt-1 font-[family-name:var(--font-display)] text-base font-bold">
          IT&apos;S YOUR BIRTHDAY MONTH!
        </h5>
        <p className="mt-0.5 text-xs text-white/90">
          Celebrate with your favourite people at ZAPP.
        </p>
        <button
          type="button"
          onClick={() => {
            setCategory('Birthday Parties');
            setSubmitted(false);
            formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }}
          className="mt-3 inline-flex min-h-9 items-center rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-[#070815] cursor-pointer"
        >
          Plan Your Celebration
        </button>
      </div>

      {/* Interactive Customizer */}
      <div
        ref={formRef}
        className="flex flex-col gap-3.5 rounded-2xl border border-white/12 bg-[#141732] p-3.5"
      >
        {submitted ? (
          <div className="flex flex-col items-center gap-2.5 py-3 text-center">
            <CheckCircle2 className="h-8 w-8 text-emerald-300" aria-hidden="true" />
            <div className="text-sm font-bold text-white">Demo Event Enquiry Captured!</div>
            <p className="text-xs text-[var(--color-text-secondary)]">
              {category} for ~{guestCount} guests ({eventDate}) with {decorOption}.
            </p>
            <span className="font-mono text-[10px] text-[var(--zapp-yellow)]">
              Simulated request — ZAPP Events Team would follow up
            </span>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-1 min-h-9 rounded-full border border-white/20 px-4 py-1.5 text-xs font-semibold text-white hover:bg-white/10 cursor-pointer"
            >
              Customize Another Event
            </button>
          </div>
        ) : (
          <>
            {/* Event Category */}
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                1. Event Category
              </span>
              <div className="flex flex-wrap gap-1.5">
                {EVENT_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={[
                      'min-h-8 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer',
                      category === cat
                        ? 'border-[var(--zapp-orange)] bg-[var(--zapp-orange)] text-white'
                        : 'border-white/12 bg-[#0b0d1f] text-[var(--color-text-secondary)]',
                    ].join(' ')}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Date & Guest Count */}
            <div className="grid grid-cols-2 gap-2">
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="demo-event-date"
                  className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-text-muted)]"
                >
                  2. Preferred Date
                </label>
                <div className="flex items-center gap-1.5 rounded-xl border border-white/12 bg-[#0b0d1f] px-2.5 py-2">
                  <Calendar className="h-3.5 w-3.5 shrink-0 text-[var(--zapp-cyan)]" aria-hidden="true" />
                  <select
                    id="demo-event-date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full bg-transparent text-xs font-semibold text-white outline-none"
                  >
                    <option value="Next Saturday" className="bg-[#0b0d1f]">Next Saturday</option>
                    <option value="Next Sunday" className="bg-[#0b0d1f]">Next Sunday</option>
                    <option value="This Month" className="bg-[#0b0d1f]">This Month</option>
                    <option value="Flexible Weekday" className="bg-[#0b0d1f]">Flexible Weekday</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-text-muted)]">
                  3. Guests (Est.)
                </span>
                <div className="flex items-center justify-between rounded-xl border border-white/12 bg-[#0b0d1f] px-2 py-1.5">
                  <button
                    type="button"
                    onClick={() => setGuestCount((g) => Math.max(5, g - 5))}
                    aria-label="Decrease guest count"
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-white/5 text-white cursor-pointer"
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <div className="flex items-center gap-1 text-xs font-bold text-white">
                    <Users className="h-3 w-3 text-[var(--zapp-yellow)]" aria-hidden="true" />
                    <span>{guestCount}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setGuestCount((g) => Math.min(120, g + 5))}
                    aria-label="Increase guest count"
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-white/5 text-white cursor-pointer"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </div>

            {/* Food & Entertainment Add-ons */}
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                4. Food &amp; Play Add-Ons
              </span>
              <div className="grid grid-cols-1 gap-1.5">
                {FOOD_ADDONS.map((addon) => {
                  const active = selectedAddons.includes(addon);
                  return (
                    <button
                      key={addon}
                      type="button"
                      onClick={() => toggleAddon(addon)}
                      aria-pressed={active}
                      className={[
                        'flex items-center justify-between rounded-xl border px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer',
                        active
                          ? 'border-[var(--zapp-purple)] bg-[var(--zapp-purple)]/20 text-white'
                          : 'border-white/8 bg-[#0b0d1f] text-[var(--color-text-secondary)]',
                      ].join(' ')}
                    >
                      <span>{addon}</span>
                      {active && <Check className="h-3.5 w-3.5 text-[var(--zapp-yellow)]" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Optional Decoration Package */}
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                5. Optional Decoration
              </span>
              <div className="flex flex-col gap-1.5">
                {DECOR_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setDecorOption(opt)}
                    className={[
                      'rounded-xl border px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer',
                      decorOption === opt
                        ? 'border-[var(--zapp-cyan)] bg-[var(--zapp-cyan)]/15 text-white'
                        : 'border-white/8 bg-[#0b0d1f] text-[var(--color-text-secondary)]',
                    ].join(' ')}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Sample Package Summary */}
            <div className="rounded-xl border border-white/10 bg-black/35 p-3 text-xs">
              <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--zapp-yellow)]">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                <span>Sample Package Summary</span>
              </div>
              <p className="mt-1 text-[var(--color-text-secondary)]">
                <strong className="text-white">{category}</strong> · {guestCount} guests ·{' '}
                {selectedAddons.length} add-on(s) · {decorOption}.
              </p>
              <p className="mt-1 font-mono text-[10px] text-[var(--color-text-muted)]">
                Illustrative summary only — custom pricing shared on enquiry.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setSubmitted(true)}
              className="min-h-10 w-full rounded-full bg-[var(--zapp-orange)] py-2 text-xs font-bold text-white hover:bg-[var(--zapp-orange-soft)] cursor-pointer"
            >
              Submit Demo Enquiry
            </button>
          </>
        )}
      </div>
    </div>
  );
}

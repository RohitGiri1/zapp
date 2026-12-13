import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { AlertTriangle, Lock, X } from 'lucide-react';
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  isWhatsAppConfigured,
} from '../../config/contact';
import { WhatsAppIcon } from './WhatsAppIcon';

export interface ContactEngineerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Accessible native <dialog> modal (mobile bottom-sheet, desktop centered card)
 * collecting Name & Position to open a pre-filled WhatsApp conversation.
 */
export function ContactEngineerModal({ isOpen, onClose }: ContactEngineerModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const nameInputId = useId();
  const positionInputId = useId();

  const [name, setName] = useState('');
  const [position, setPosition] = useState('');
  const [touched, setTouched] = useState<{ name: boolean; position: boolean }>({
    name: false,
    position: false,
  });
  const [configWarning, setConfigWarning] = useState(false);

  const trimmedName = name.trim();
  const trimmedPosition = position.trim();
  const nameError =
    touched.name && trimmedName.length === 0 ? 'Please enter your full name.' : '';
  const positionError =
    touched.position && trimmedPosition.length === 0
      ? 'Please enter your role or position at ZAPP.'
      : '';
  const isFormValid = trimmedName.length > 0 && trimmedPosition.length > 0;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      setConfigWarning(false);
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, position: true });

    if (!isFormValid) return;

    if (!isWhatsAppConfigured()) {
      setConfigWarning(true);
      return;
    }

    const url = buildWhatsAppUrl(trimmedName, trimmedPosition);
    const opened = window.open(url, '_blank', 'noopener,noreferrer');
    if (!opened) {
      window.location.href = url;
    }
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (sheetRef.current && !sheetRef.current.contains(e.target as Node)) {
          onClose();
        }
      }}
      className="zapp-contact-dialog"
    >
      <div className="flex h-full w-full items-end justify-center sm:items-center sm:p-4">
        <div
          ref={sheetRef}
          className="zapp-contact-sheet relative w-full max-w-lg overflow-hidden rounded-t-[1.75rem] border border-[var(--zapp-purple)]/55 bg-[#0b0d1f] shadow-[0_-12px_60px_rgba(0,0,0,0.9),0_0_50px_-15px_rgba(142,32,202,0.5)] sm:rounded-[1.5rem]"
        >
          {/* Top accent highlight */}
          <div
            className="h-1 w-full bg-gradient-to-r from-[var(--zapp-purple)] via-[var(--zapp-orange)] to-[var(--zapp-yellow)]"
            aria-hidden="true"
          />

          {/* Mobile drag affordance bar */}
          <div className="flex justify-center pt-2.5 sm:hidden" aria-hidden="true">
            <span className="h-1 w-10 rounded-full bg-white/20" />
          </div>

          <div className="p-5 sm:p-7">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--zapp-yellow)]">
                  Direct Engineer Connect
                </span>
                <h1
                  id={titleId}
                  className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold leading-tight text-white sm:text-2xl"
                >
                  LET&apos;S BUILD THE NEXT CHAPTER OF ZAPP.
                </h1>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close contact dialog"
                className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/15 cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
              Tell me a little about yourself before we connect on WhatsApp.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-5 flex flex-col gap-4">
              {/* Field 1: Your Name */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor={nameInputId}
                  className="text-xs font-semibold uppercase tracking-wider text-white"
                >
                  Your Name <span className="text-[var(--zapp-orange)]">*</span>
                </label>
                <input
                  id={nameInputId}
                  type="text"
                  required
                  autoFocus
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onBlur={() => setTouched((t) => ({ ...t, name: true }))}
                  placeholder="Enter your full name"
                  aria-invalid={Boolean(nameError)}
                  aria-describedby={nameError ? `${nameInputId}-err` : undefined}
                  className={[
                    'min-h-12 w-full rounded-xl border bg-[#141732] px-4 py-3 text-sm text-white placeholder:text-[var(--color-text-muted)] outline-none transition-colors',
                    nameError
                      ? 'border-red-400 focus:border-red-400'
                      : 'border-white/15 focus:border-[var(--zapp-orange)]',
                  ].join(' ')}
                />
                {nameError && (
                  <p id={`${nameInputId}-err`} className="text-xs font-medium text-red-300">
                    {nameError}
                  </p>
                )}
              </div>

              {/* Field 2: Your Position */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor={positionInputId}
                  className="text-xs font-semibold uppercase tracking-wider text-white"
                >
                  Your Position <span className="text-[var(--zapp-orange)]">*</span>
                </label>
                <input
                  id={positionInputId}
                  type="text"
                  required
                  value={position}
                  onChange={(e) => setPosition(e.target.value)}
                  onBlur={() => setTouched((t) => ({ ...t, position: true }))}
                  placeholder="e.g. Founder, Owner, Director, Manager"
                  aria-invalid={Boolean(positionError)}
                  aria-describedby={positionError ? `${positionInputId}-err` : undefined}
                  className={[
                    'min-h-12 w-full rounded-xl border bg-[#141732] px-4 py-3 text-sm text-white placeholder:text-[var(--color-text-muted)] outline-none transition-colors',
                    positionError
                      ? 'border-red-400 focus:border-red-400'
                      : 'border-white/15 focus:border-[var(--zapp-orange)]',
                  ].join(' ')}
                />
                {positionError && (
                  <p id={`${positionInputId}-err`} className="text-xs font-medium text-red-300">
                    {positionError}
                  </p>
                )}
              </div>

              {/* Live Message Preview when valid */}
              {isFormValid && (
                <div className="rounded-xl border border-[var(--zapp-purple)]/40 bg-[var(--zapp-purple)]/12 p-3 text-xs text-[var(--color-text-secondary)]">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--zapp-yellow)]">
                    Pre-filled WhatsApp Message
                  </span>
                  <p className="mt-1 italic text-white/95">
                    “{buildWhatsAppMessage(trimmedName, trimmedPosition)}”
                  </p>
                </div>
              )}

              {configWarning && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-amber-400/50 bg-amber-500/15 p-3 text-xs text-amber-200"
                >
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    Developer Notice: Configure a valid international digits-only{' '}
                    <code>WHATSAPP_NUMBER</code> in <code>src/config/contact.ts</code> before
                    redirecting.
                  </span>
                </div>
              )}

              <button
                type="submit"
                disabled={!isFormValid}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[var(--zapp-orange)] to-[#ff8c2e] px-6 py-3.5 text-sm font-bold tracking-wide text-white shadow-[var(--shadow-glow-orange)] transition-opacity hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
              >
                <WhatsAppIcon className="h-4.5 w-4.5" />
                <span>CONNECT ON WHATSAPP</span>
              </button>

              <p className="flex items-center justify-center gap-1.5 text-center text-[11px] text-[var(--color-text-muted)]">
                <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>Your details will only be used to personalize this conversation.</span>
              </p>
            </form>
          </div>
        </div>
      </div>
    </dialog>
  );
}

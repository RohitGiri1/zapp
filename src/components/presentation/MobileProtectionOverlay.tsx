import { useEffect, useId, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Check,
  Code2,
  Coffee,
  Copy,
  Laptop,
  Monitor,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import zappLogoLight from '../../assets/zapp-logo-light.webp';

export interface MobileProtectionOverlayProps {
  isOpen: boolean;
  onContinueAnyway: () => void;
}

/**
 * Full-screen mobile protection overlay using native top-layer <dialog>
 * with playful developer messaging, desktop instruction reveal, and
 * non-blocking session-remembered entry.
 */
export function MobileProtectionOverlay({
  isOpen,
  onContinueAnyway,
}: MobileProtectionOverlayProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const prefersReducedMotion = useReducedMotion();

  const [showDesktopTip, setShowDesktopTip] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      setIsExiting(false);
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const handleDismiss = () => {
    if (prefersReducedMotion) {
      onContinueAnyway();
      return;
    }
    setIsExiting(true);
    window.setTimeout(() => {
      onContinueAnyway();
    }, 180);
  };

  const handleCopyUrl = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(window.location.href);
      }
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      setCopiedLink(false);
    }
  };

  if (!isOpen) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault();
        handleDismiss();
      }}
      className="zapp-mobile-guard-dialog"
    >
      <div
        className={[
          'relative flex min-h-[100dvh] w-full flex-col justify-between overflow-y-auto overscroll-contain bg-[#070815] px-5 pb-8 pt-6 text-white transition-opacity duration-200',
          isExiting ? 'opacity-0' : 'opacity-100',
        ].join(' ')}
      >
        {/* Ambient Orange & Purple Glows */}
        <div
          className="pointer-events-none fixed -left-20 -top-20 h-72 w-72 rounded-full opacity-35 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(142, 32, 202, 0.65) 0%, transparent 70%)',
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none fixed -bottom-24 -right-20 h-72 w-72 rounded-full opacity-30 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 107, 26, 0.6) 0%, transparent 70%)',
          }}
          aria-hidden="true"
        />

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 mx-auto flex w-full max-w-md flex-1 flex-col justify-between gap-6"
        >
          {/* Top Brand + Label */}
          <div className="flex items-center justify-between gap-3">
            <img
              src={zappLogoLight}
              alt="ZAPP India"
              width={92}
              height={25}
              className="h-6 w-auto object-contain"
            />
            <span className="whitespace-nowrap rounded-full border border-[var(--zapp-orange)]/45 bg-[var(--zapp-orange)]/15 px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.06em] text-[var(--zapp-yellow)] sm:px-3 sm:text-[10px] sm:tracking-wider">
              DEVELOPER&apos;S SPECIAL REQUEST ❤️
            </span>
          </div>

          {/* Center Visual Composition: Floating Shield + Smartphone vs Developer Desktop */}
          <div className="flex flex-col items-center gap-5 text-center">
            <div className="relative flex items-center justify-center gap-4 py-2">
              {/* Mini Smartphone Icon Card */}
              <div className="flex h-16 w-12 flex-col items-center justify-center gap-1 rounded-2xl border border-white/15 bg-[#12142d] opacity-75">
                <Smartphone className="h-5 w-5 text-[var(--color-text-muted)]" aria-hidden="true" />
                <span className="font-mono text-[8px] text-[var(--color-text-muted)]">TINY</span>
              </div>

              {/* Gentle Floating Shield / Lock Emblem */}
              <motion.div
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { y: [-3, 3, -3] }
                }
                transition={
                  prefersReducedMotion
                    ? undefined
                    : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }
                }
                className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[var(--zapp-purple)]/60 bg-gradient-to-br from-[#2a144b] via-[#171636] to-[#2b1525] shadow-[0_0_30px_-6px_rgba(142,32,202,0.75)]"
                aria-hidden="true"
              >
                <ShieldCheck className="h-8 w-8 text-[var(--zapp-yellow)]" />
              </motion.div>

              {/* Developer Laptop & Code Workspace Card */}
              <div className="flex h-16 w-20 flex-col items-center justify-center gap-1 rounded-2xl border border-[var(--zapp-orange)]/50 bg-[#171432] shadow-[0_0_24px_-10px_rgba(255,107,26,0.55)]">
                <div className="flex items-center gap-1">
                  <Laptop className="h-4 w-4 text-[var(--zapp-orange)]" aria-hidden="true" />
                  <Code2 className="h-4 w-4 text-[var(--zapp-cyan)]" aria-hidden="true" />
                </div>
                <span className="font-mono text-[8px] font-bold text-[var(--zapp-yellow)]">
                  BIG SCREEN
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <h1
                id={titleId}
                className="font-[family-name:var(--font-display)] text-2xl font-bold leading-[1.12] tracking-tight text-white sm:text-[1.75rem]"
              >
                WAIT! THIS EXPERIENCE DESERVES A{' '}
                <span className="bg-gradient-to-r from-[var(--zapp-orange)] to-[var(--zapp-yellow)] bg-clip-text text-transparent">
                  BIGGER SCREEN.
                </span>
              </h1>

              <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
                Bro, the developer has put a lot of effort into crafting this experience. Every animation, interaction, dashboard and detail has been carefully designed to look its best on a desktop screen.
              </p>

              <p className="rounded-2xl border border-[var(--zapp-purple)]/40 bg-[#13152d]/90 px-4 py-3 text-sm font-medium leading-relaxed text-white">
                Please don&apos;t judge this entire masterpiece through a tiny screen. Give it the big-screen experience it deserves!
              </p>

              <p className="inline-flex items-center justify-center gap-1.5 text-xs text-[var(--color-text-muted)]">
                <Coffee className="h-3.5 w-3.5 shrink-0 text-[var(--zapp-yellow)]" aria-hidden="true" />
                <span>
                  Built with countless hours of coding, debugging, coffee and a little bit of madness.
                </span>
              </p>
            </div>
          </div>

          {/* Interactive Actions */}
          <div className="flex flex-col gap-3 pt-1">
            {showDesktopTip && (
              <div
                role="status"
                className="flex flex-col gap-2.5 rounded-2xl border border-[var(--zapp-cyan)]/45 bg-[#101830] p-4 text-left"
              >
                <div className="flex items-start gap-2.5">
                  <Monitor className="mt-0.5 h-4 w-4 shrink-0 text-[var(--zapp-cyan)]" aria-hidden="true" />
                  <div className="text-xs leading-relaxed text-[var(--color-text-secondary)]">
                    <div className="font-semibold text-white">
                      Recommended: Desktop or Laptop View
                    </div>
                    <p className="mt-0.5">
                      Open this link on your laptop or desktop for the best experience.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyUrl}
                  className="inline-flex min-h-9 w-fit items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold text-white hover:bg-white/10 cursor-pointer"
                >
                  {copiedLink ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                      <span>Link Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[var(--zapp-yellow)]" aria-hidden="true" />
                      <span>Copy Proposal Link</span>
                    </>
                  )}
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowDesktopTip(true)}
              autoFocus
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[var(--zapp-orange)] to-[#ff8c2e] px-5 py-3.5 text-sm font-bold tracking-wide text-white shadow-[var(--shadow-glow-orange)] transition-transform active:scale-[0.98] cursor-pointer"
            >
              <Monitor className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>OPEN ON DESKTOP</span>
            </button>

            <button
              type="button"
              onClick={handleDismiss}
              className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-white/20 bg-white/[0.04] px-5 py-3 text-xs font-bold tracking-wide text-[var(--color-text-secondary)] transition-colors hover:border-white/35 hover:bg-white/[0.08] hover:text-white active:scale-[0.98] cursor-pointer"
            >
              I UNDERSTAND, LET ME IN ANYWAY
            </button>
          </div>
        </motion.div>
      </div>
    </dialog>
  );
}

import { forwardRef, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  fullWidth?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  className?: string;
  ariaLabel?: string;
  ariaExpanded?: boolean;
  ariaControls?: string;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--zapp-orange)] text-white hover:bg-[var(--zapp-orange-soft)] shadow-[var(--shadow-glow-orange)] border border-white/15',
  secondary:
    'bg-[var(--zapp-purple)] text-white hover:bg-[var(--zapp-purple-bright)] shadow-[var(--shadow-glow-purple)] border border-white/15',
  outline:
    'bg-[var(--color-surface)]/80 text-white border border-white/20 hover:border-[var(--zapp-yellow)] hover:bg-[var(--color-surface-hover)]',
  ghost:
    'bg-transparent text-[var(--color-text-secondary)] hover:text-white hover:bg-white/10 border border-transparent',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-10 px-4 py-2 text-sm gap-2',
  md: 'min-h-11 px-5 py-2.5 text-sm sm:text-base gap-2.5',
  lg: 'min-h-12 px-6 py-3.5 text-base gap-3',
};

/**
 * Reusable interactive button / anchor-button with mobile-first touch targets
 * and reduced-motion-safe Framer Motion feedback.
 */
export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  function Button(
    {
      children,
      variant = 'primary',
      size = 'md',
      href,
      onClick,
      type = 'button',
      disabled = false,
      fullWidth = false,
      leftIcon,
      rightIcon,
      className = '',
      ariaLabel,
      ariaExpanded,
      ariaControls,
    },
    ref
  ) {
    const prefersReducedMotion = useReducedMotion();

    const baseClasses = [
      'inline-flex items-center justify-center font-semibold tracking-tight',
      'rounded-[var(--radius-pill)] transition-colors duration-200',
      'cursor-pointer select-none whitespace-nowrap',
      'disabled:opacity-50 disabled:cursor-not-allowed',
      VARIANT_CLASSES[variant],
      SIZE_CLASSES[size],
      fullWidth ? 'w-full' : '',
      className,
    ]
      .filter(Boolean)
      .join(' ');

    const motionProps =
      prefersReducedMotion || disabled
        ? {}
        : {
            whileHover: { y: -1.5, scale: 1.01 },
            whileTap: { scale: 0.98 },
            transition: { duration: 0.16, ease: 'easeOut' as const },
          };

    if (href) {
      return (
        <motion.a
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          onClick={onClick}
          className={baseClasses}
          aria-label={ariaLabel}
          {...motionProps}
        >
          {leftIcon && <span className="shrink-0" aria-hidden="true">{leftIcon}</span>}
          <span>{children}</span>
          {rightIcon && <span className="shrink-0" aria-hidden="true">{rightIcon}</span>}
        </motion.a>
      );
    }

    return (
      <motion.button
        ref={ref as React.Ref<HTMLButtonElement>}
        type={type}
        disabled={disabled}
        onClick={onClick}
        className={baseClasses}
        aria-label={ariaLabel}
        aria-expanded={ariaExpanded}
        aria-controls={ariaControls}
        {...motionProps}
      >
        {leftIcon && <span className="shrink-0" aria-hidden="true">{leftIcon}</span>}
        <span>{children}</span>
        {rightIcon && <span className="shrink-0" aria-hidden="true">{rightIcon}</span>}
      </motion.button>
    );
  }
);

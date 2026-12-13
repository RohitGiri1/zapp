import { useCallback } from 'react';

/**
 * Provides reduced-motion-aware smooth scrolling to presentation section IDs.
 */
export function useSmoothScroll() {
  const scrollToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    target.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  }, []);

  return { scrollToSection };
}

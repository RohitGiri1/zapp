import { useEffect, useState } from 'react';
import { HERO_SECTION_ID, PROPOSAL_CHAPTERS } from '../data/proposal';

/**
 * Tracks the currently active presentation section deterministically using
 * viewport scroll position, ensuring tall chapters (07, 08) activate reliably.
 */
export function useActiveChapter(): string {
  const [activeId, setActiveId] = useState<string>(HERO_SECTION_ID);

  useEffect(() => {
    const sectionIds = [HERO_SECTION_ID, ...PROPOSAL_CHAPTERS.map((c) => c.id)];
    let rafId = 0;

    const computeActive = () => {
      rafId = 0;
      const anchorOffset = window.innerHeight * 0.32;
      let current = sectionIds[0];

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= anchorOffset) {
          current = id;
        }
      }

      // When scrolled near the very bottom, ensure the final chapter is active
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        current = sectionIds[sectionIds.length - 1];
      }

      setActiveId((prev) => (prev === current ? prev : current));
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(computeActive);
      }
    };

    computeActive();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, []);

  return activeId;
}

import { useEffect, useState } from 'react';
import { HERO_SECTION_ID, PROPOSAL_CHAPTERS } from '../data/proposal';

/**
 * Tracks the currently visible presentation section using IntersectionObserver.
 */
export function useActiveChapter(): string {
  const [activeId, setActiveId] = useState<string>(HERO_SECTION_ID);

  useEffect(() => {
    const sectionIds = [HERO_SECTION_ID, ...PROPOSAL_CHAPTERS.map((c) => c.id)];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -48% 0px',
        threshold: [0.05, 0.2, 0.5],
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return activeId;
}

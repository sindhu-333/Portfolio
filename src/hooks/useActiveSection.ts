import { useEffect, useState } from 'react';

export const SECTION_IDS = [
  'top',
  'about',
  'stack',
  'projects',
  'achievements',
  'certificates',
  'contact',
] as const;

export type SectionId = (typeof SECTION_IDS)[number];

export function useActiveSection(): { activeSection: SectionId; scrollPercent: number } {
  const [activeSection, setActiveSection] = useState<SectionId>('top');
  const [scrollPercent, setScrollPercent] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, Math.round((scrollTop / docHeight) * 100))) : 0;
      setScrollPercent(pct);

      const probe = scrollTop + window.innerHeight * 0.36;
      let current: SectionId = 'top';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.offsetTop <= probe) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return { activeSection, scrollPercent };
}

import { useEffect, useState } from 'react';
import { NAV_ITEMS } from '../data/portfolioData';

export interface ScrollState {
  progress: number;
  isScrolled: boolean;
  showTopBtn: boolean;
  activeSection: string;
}

/**
 * Single rAF-throttled passive scroll listener for progress bar, navbar state,
 * back-to-top button visibility, and active section scroll-spy.
 */
export function useScrollState(): ScrollState {
  const [state, setState] = useState<ScrollState>({
    progress: 0,
    isScrolled: false,
    showTopBtn: false,
    activeSection: 'home',
  });

  useEffect(() => {
    let rafId: number | null = null;

    const update = () => {
      rafId = null;
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(100, Math.max(0, (scrollY / maxScroll) * 100)) : 0;

      const nav = document.querySelector('nav');
      const navHeight = nav ? nav.offsetHeight : 80;

      let current = 'home';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && scrollY >= el.offsetTop - navHeight - 40) {
          current = item.id;
        }
      }

      setState((prev) => {
        if (
          Math.abs(prev.progress - progress) < 0.2 &&
          prev.isScrolled === (scrollY > 50) &&
          prev.showTopBtn === (scrollY > 350) &&
          prev.activeSection === current
        ) {
          return prev;
        }
        return {
          progress,
          isScrolled: scrollY > 50,
          showTopBtn: scrollY > 350,
          activeSection: current,
        };
      });
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    update();

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return state;
}

import { useEffect, useState, type RefObject } from 'react';
import { clampProgress, computeStickyProgress } from '../utils/scrollMotion';

// Subscribes reactively to the OS prefers-reduced-motion media query.
export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

// Drives a GPU-only scaleX(0..1) scroll progress bar on a DOM ref without React re-renders.
export function useScrollProgressBar(barRef: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    let rafId: number | null = null;

    const update = () => {
      rafId = null;
      const el = barRef.current;
      if (!el) return;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? clampProgress(window.scrollY / maxScroll) : 0;
      el.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };

    const schedule = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [barRef]);
}

// Updates CSS custom property --hero-progress (0..1) directly on a sticky container via rAF.
export function useStickyScrollProgress(
  sectionRef: RefObject<HTMLElement | null>,
  targetRef: RefObject<HTMLElement | null>,
  disabled: boolean,
): void {
  useEffect(() => {
    const target = targetRef.current;
    if (!target) return;

    if (disabled || typeof window === 'undefined') {
      target.style.setProperty('--hero-progress', '0');
      return;
    }

    let rafId: number | null = null;

    const update = () => {
      rafId = null;
      const section = sectionRef.current;
      const stage = targetRef.current;
      if (!section || !stage) return;

      const rect = section.getBoundingClientRect();
      const progress = computeStickyProgress(
        rect.top,
        rect.height,
        window.innerHeight,
      );
      stage.style.setProperty('--hero-progress', progress.toFixed(4));
    };

    const schedule = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [sectionRef, targetRef, disabled]);
}

// Triggers once when an element enters the viewport, honoring prefers-reduced-motion.
export function useInViewOnce(
  ref: RefObject<HTMLElement | null>,
  reducedMotion: boolean,
): boolean {
  const [visible, setVisible] = useState<boolean>(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(true);
      return;
    }

    const node = ref.current;
    if (!node || typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -36px 0px' },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [ref, reducedMotion]);

  return visible;
}

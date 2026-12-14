import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useInViewOnce, usePrefersReducedMotion } from '../../hooks/useScrollMotion';
import { formatInterpolatedMetric, parseAnimatedMetric } from '../../utils/scrollMotion';

export type ScrollRevealVariant = 'up' | 'left' | 'right' | 'scale';

interface ScrollRevealProps {
  children: ReactNode;
  variant?: ScrollRevealVariant;
  delayMs?: number;
  className?: string;
}

const HIDDEN_TRANSFORM: Record<ScrollRevealVariant, string> = {
  up: 'translate3d(0, 20px, 0)',
  left: 'translate3d(-22px, 0, 0)',
  right: 'translate3d(22px, 0, 0)',
  scale: 'scale3d(0.975, 0.975, 1)',
};

// Shared A-09 scroll-reveal wrapper using GPU-only opacity + transform with reduced-motion safety.
export function ScrollReveal({
  children,
  variant = 'up',
  delayMs = 0,
  className = '',
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const isVisible = useInViewOnce(ref, reducedMotion);

  // Cap stagger delay under ux-motion #3 (< 300ms ceiling)
  const clampedDelay = Math.min(Math.max(delayMs, 0), 240);

  return (
    <div
      ref={ref}
      className={className}
      style={
        reducedMotion
          ? undefined
          : {
              opacity: isVisible ? 1 : 0.01,
              transform: isVisible ? 'translate3d(0, 0, 0) scale3d(1, 1, 1)' : HIDDEN_TRANSFORM[variant],
              transitionProperty: 'opacity, transform',
              transitionDuration: '320ms',
              transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
              transitionDelay: `${clampedDelay}ms`,
            }
      }
    >
      {children}
    </div>
  );
}

interface AnimatedMetricValueProps {
  figure: string;
  className?: string;
}

// Smooth tabular-nums count-up for ILO/WEF figures on first scroll-in (ux-motion #14).
export function AnimatedMetricValue({ figure, className = '' }: AnimatedMetricValueProps) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const isVisible = useInViewOnce(spanRef, reducedMotion);
  const [display, setDisplay] = useState<string>(figure);

  useEffect(() => {
    if (reducedMotion || !isVisible) {
      setDisplay(figure);
      return;
    }

    const parsed = parseAnimatedMetric(figure);
    if (!parsed) {
      setDisplay(figure);
      return;
    }

    let rafId = 0;
    const durationMs = 460;
    const startTime = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - startTime) / durationMs, 1);
      setDisplay(formatInterpolatedMetric(parsed, progress));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        setDisplay(figure);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [figure, isVisible, reducedMotion]);

  return (
    <span ref={spanRef} className={`tabular-nums ${className}`}>
      {display}
    </span>
  );
}

import { useRef, type CSSProperties } from 'react';
import {
  usePrefersReducedMotion,
  useStickyScrollProgress,
} from '../../hooks/useScrollMotion';

// Scroll-driven editorial hero: human and robotic hands frame the center and lift apart on scroll.
export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useStickyScrollProgress(sectionRef, stageRef, reducedMotion);

  const stageStyle = {
    '--hero-progress': '0',
  } as CSSProperties;

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative -mt-[65px] bg-[var(--bg-canvas)] min-h-[118vh] sm:min-h-[145vh]"
    >
      {/* Sticky full-viewport stage using overflow-x-clip so sticky positioning stays intact */}
      <div
        ref={stageRef}
        style={stageStyle}
        className="sticky top-0 flex min-h-[100dvh] w-full flex-col justify-center gap-10 overflow-x-clip pt-[92px] pb-10 sm:gap-14 sm:pt-[108px] sm:pb-12"
      >
        {/* Subtle top architectural tint bleeding seamlessly to y=0 behind the borderless header */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[320px]"
          style={{
            background:
              'linear-gradient(180deg, var(--bg-tint) 0%, var(--bg-canvas) 100%)',
          }}
        />

        {/* Monumental centered headline */}
        <div
          className="relative z-10 mx-auto w-full max-w-5xl px-5 text-center sm:px-8"
          style={
            reducedMotion
              ? undefined
              : {
                  transform: 'translate3d(0, calc(var(--hero-progress, 0) * -22px), 0)',
                  willChange: 'transform',
                }
          }
        >
          <h1
            id="hero-heading"
            className="font-display mx-auto max-w-4xl font-normal text-[var(--text-primary)]"
            style={{
              fontSize: 'clamp(2.65rem, 6.2vw, 5.25rem)',
              lineHeight: 0.96,
              letterSpacing: '-0.03em',
            }}
          >
            Spot fake health endorsements before they spread
          </h1>
        </div>

        {/* Full-bleed scroll-parting human & robotic hand choreography */}
        <div
          aria-hidden="true"
          className="relative z-20 flex w-full items-center justify-center py-4 sm:py-6"
        >
          {/* Edge-to-edge opposing hands layer */}
          <div className="relative flex w-full items-center justify-between gap-4 sm:gap-10">
            {/* Left: human hand lifting up and left on scroll */}
            <div
              className="w-[46%] max-w-[580px] shrink-0 select-none sm:w-[44%]"
              style={
                reducedMotion
                  ? undefined
                  : {
                      transform:
                        'translate3d(calc(var(--hero-progress, 0) * -22vw), calc(var(--hero-progress, 0) * -68px), 0) rotate(calc(var(--hero-progress, 0) * -9deg))',
                      transformOrigin: 'left center',
                      willChange: 'transform',
                    }
              }
            >
              <img
                src="/images/human-hand.png"
                alt=""
                width={960}
                height={492}
                decoding="async"
                fetchPriority="high"
                className="block h-auto w-full object-contain"
              />
            </div>

            {/* Right: articulated robotic hand lifting up and right on scroll */}
            <div
              className="w-[46%] max-w-[580px] shrink-0 select-none sm:w-[44%]"
              style={
                reducedMotion
                  ? undefined
                  : {
                      transform:
                        'translate3d(calc(var(--hero-progress, 0) * 22vw), calc(var(--hero-progress, 0) * -68px), 0) rotate(calc(var(--hero-progress, 0) * 9deg))',
                      transformOrigin: 'right center',
                      willChange: 'transform',
                    }
              }
            >
              <img
                src="/images/robot-hand.png"
                alt=""
                width={960}
                height={386}
                decoding="async"
                fetchPriority="high"
                className="block h-auto w-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

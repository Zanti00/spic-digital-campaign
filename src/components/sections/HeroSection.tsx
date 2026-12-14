import { useRef, type CSSProperties } from 'react';
import { ArrowDown } from 'lucide-react';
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
        className="sticky top-0 flex min-h-[100dvh] w-full flex-col justify-between overflow-x-clip pt-[92px] pb-10 sm:pt-[108px] sm:pb-12"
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
          className="relative z-20 my-3 flex w-full items-center justify-center py-4 sm:my-4 sm:py-6"
        >
          {/* Quiet verification horizon hairline and center checkpoint expanding as hands lift apart */}
          <div className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 items-center justify-center">
            <div
              className="h-px w-full max-w-6xl bg-[var(--border-hairline)]"
              style={
                reducedMotion
                  ? undefined
                  : {
                      opacity: 'calc(0.55 + var(--hero-progress, 0) * 0.45)',
                    }
              }
            />
          </div>

          <div
            className="pointer-events-none absolute top-1/2 left-1/2 z-10 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--accent-primary)] bg-[var(--bg-surface)] sm:h-14 sm:w-14"
            style={
              reducedMotion
                ? undefined
                : {
                    opacity: 'var(--hero-progress, 0)',
                    transform:
                      'translate3d(-50%, -50%, 0) scale(calc(0.72 + var(--hero-progress, 0) * 0.28))',
                    willChange: 'transform, opacity',
                  }
            }
          >
            <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 text-[var(--accent-primary)]">
              <path
                d="M5 12.5 L9.8 17.2 L19 7.8"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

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
                style={{
                  filter: 'drop-shadow(0 18px 26px rgba(17, 24, 28, 0.14))',
                }}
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
                style={{
                  filter: 'drop-shadow(0 18px 26px rgba(17, 24, 28, 0.22))',
                }}
              />
            </div>
          </div>
        </div>

        {/* Supporting thesis + single primary CTA anchored cleanly above the fold */}
        <div
          className="relative z-10 mx-auto w-full max-w-3xl px-5 text-center sm:px-8"
          style={
            reducedMotion
              ? undefined
              : {
                  transform: 'translate3d(0, calc(var(--hero-progress, 0) * -14px), 0)',
                  willChange: 'transform',
                }
          }
        >
          <p className="text-body-scale mx-auto max-w-[52ch] text-[var(--text-muted)]">
            Practice spotting AI deepfake diabetes ads, verify remedies on the Philippine FDA
            portal, and share verified habits with family.
          </p>

          <div className="mt-6 sm:mt-7">
            <a
              href="#challenge"
              className="transition-interactive inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-md bg-[var(--accent-primary)] px-6 py-3 text-body-scale font-semibold text-[var(--text-on-accent)] hover:bg-[var(--accent-primary-hover)] active:scale-[0.99]"
            >
              <span>Take the Prebunking Check</span>
              <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

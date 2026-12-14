import type { ReactNode } from 'react';
import { ScrollReveal } from './ScrollReveal';

export interface SectionShellProps {
  id: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  hideDivider?: boolean;
}

// Editorial section wrapper enforcing consistent rhythm, top hairline, and direct h2 hierarchy.
export function SectionShell({
  id,
  title,
  subtitle,
  children,
  className = '',
  containerClassName = '',
  hideDivider = false,
}: SectionShellProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`scroll-mt-20 py-14 sm:py-20 ${
        hideDivider ? '' : 'border-t border-[var(--border-hairline)]'
      } ${className}`.trim()}
    >
      <div className={`mx-auto max-w-6xl px-5 sm:px-8 ${containerClassName}`.trim()}>
        <ScrollReveal variant="up" className="mb-8 sm:mb-10">
          <h2
            id={headingId}
            className="font-display text-heading-scale font-normal text-[var(--text-primary)]"
          >
            {title}
          </h2>
          {subtitle && (
            <p className="text-body-scale mt-2.5 max-w-[65ch] text-[var(--text-muted)]">
              {subtitle}
            </p>
          )}
        </ScrollReveal>
        {children}
      </div>
    </section>
  );
}

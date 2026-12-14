import type { ReactNode } from 'react';
import { ExternalLink } from 'lucide-react';

export interface ExternalCitationLinkProps {
  href: string;
  children: ReactNode;
  variant?: 'inline' | 'primary' | 'secondary';
  ariaLabel?: string;
  className?: string;
}

// Single canonical outbound link primitive enforcing rel="noopener noreferrer" and 44px hit targets.
export function ExternalCitationLink({
  href,
  children,
  variant = 'inline',
  ariaLabel,
  className = '',
}: ExternalCitationLinkProps) {
  const variantClasses: Record<NonNullable<ExternalCitationLinkProps['variant']>, string> = {
    inline:
      'inline-flex min-h-[44px] items-center gap-1.5 text-sm-scale font-medium text-[var(--accent-primary)] underline decoration-current/40 underline-offset-4 hover:text-[var(--accent-primary-hover)] hover:decoration-current',
    primary:
      'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[var(--accent-primary)] px-4 py-2.5 text-sm-scale font-semibold text-[var(--text-on-accent)] hover:bg-[var(--accent-primary-hover)] active:scale-[0.99]',
    secondary:
      'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm-scale font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] active:scale-[0.99]',
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className={`transition-interactive ${variantClasses[variant]} ${className}`.trim()}
    >
      <span>{children}</span>
      <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
    </a>
  );
}

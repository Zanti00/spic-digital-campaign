import type { ReactNode } from 'react';
import { AlertTriangle, CheckCircle2, FileText, Info } from 'lucide-react';

export type StatusCalloutTone = 'verified' | 'alert' | 'caution' | 'neutral';

export interface StatusCalloutProps {
  tone: StatusCalloutTone;
  title?: string;
  children: ReactNode;
  role?: 'status' | 'alert' | 'note';
  ariaLive?: 'polite' | 'assertive' | 'off';
  className?: string;
}

const TONE_CONFIG: Record<
  StatusCalloutTone,
  {
    bgVar: string;
    accentVar: string;
    Icon: typeof CheckCircle2;
  }
> = {
  verified: {
    bgVar: 'var(--semantic-verified-bg)',
    accentVar: 'var(--semantic-verified)',
    Icon: CheckCircle2,
  },
  alert: {
    bgVar: 'var(--semantic-alert-bg)',
    accentVar: 'var(--semantic-alert)',
    Icon: AlertTriangle,
  },
  caution: {
    bgVar: 'var(--semantic-caution-bg)',
    accentVar: 'var(--semantic-caution)',
    Icon: Info,
  },
  neutral: {
    bgVar: 'var(--bg-tint)',
    accentVar: 'var(--border-hairline)',
    Icon: FileText,
  },
};

// Single-level semantic callout block with left accent bar and crisp icon (no nested card borders).
export function StatusCallout({
  tone,
  title,
  children,
  role = 'note',
  ariaLive,
  className = '',
}: StatusCalloutProps) {
  const { bgVar, accentVar, Icon } = TONE_CONFIG[tone];

  return (
    <div
      role={role}
      aria-live={ariaLive}
      className={`rounded-r-md border-l-4 px-4 py-4 sm:px-5 ${className}`.trim()}
      style={{
        backgroundColor: bgVar,
        borderLeftColor: accentVar,
      }}
    >
      <div className="flex items-start gap-3">
        <Icon
          className="mt-0.5 h-5 w-5 shrink-0"
          style={{ color: tone === 'neutral' ? 'var(--text-muted)' : accentVar }}
          aria-hidden="true"
        />
        <div className="min-w-0 flex-1 space-y-1.5">
          {title && (
            <p className="text-body-scale font-semibold text-[var(--text-primary)]">{title}</p>
          )}
          <div className="text-body-scale text-[var(--text-primary)]">{children}</div>
        </div>
      </div>
    </div>
  );
}

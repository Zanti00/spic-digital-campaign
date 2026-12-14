// Pure math and parsing helpers for scroll-driven motion and animated tabular metrics.

export interface ParsedMetric {
  prefix: string;
  value: number;
  decimals: number;
  suffix: string;
}

// Clamps a numeric progress value into the normalized [0, 1] range.
export function clampProgress(value: number): number {
  if (!Number.isFinite(value)) return 0;
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

// Computes normalized [0, 1] scroll progress through a tall sticky section.
export function computeStickyProgress(
  rectTop: number,
  sectionHeight: number,
  viewportHeight: number,
): number {
  const scrollableDistance = sectionHeight - viewportHeight;
  if (scrollableDistance <= 0) return 0;
  return clampProgress(-rectTop / scrollableDistance);
}

// Parses compact campaign statistics like "12.7M", "2x", "~3.6%", or "26%" for smooth count-up.
export function parseAnimatedMetric(figure: string): ParsedMetric | null {
  const match = figure.trim().match(/^([^0-9]*)(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return null;

  const [, prefix, numericPart, suffix] = match;
  const value = Number(numericPart);
  if (!Number.isFinite(value)) return null;

  const decimalIndex = numericPart.indexOf('.');
  const decimals = decimalIndex === -1 ? 0 : numericPart.length - decimalIndex - 1;

  return { prefix, value, decimals, suffix };
}

// Formats an interpolated metric value while preserving prefix, suffix, and decimal precision.
export function formatInterpolatedMetric(parsed: ParsedMetric, progress: number): string {
  const t = clampProgress(progress);
  // Ease-out cubic curve so numbers decelerate smoothly into their final value
  const eased = 1 - Math.pow(1 - t, 3);
  const current = parsed.value * eased;
  return `${parsed.prefix}${current.toFixed(parsed.decimals)}${parsed.suffix}`;
}

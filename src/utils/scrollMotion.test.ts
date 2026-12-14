import { describe, expect, it } from 'vitest';
import {
  clampProgress,
  computeStickyProgress,
  formatInterpolatedMetric,
  parseAnimatedMetric,
} from './scrollMotion';

describe('scrollMotion helpers', () => {
  it('clamps progress cleanly into [0, 1]', () => {
    expect(clampProgress(-0.5)).toBe(0);
    expect(clampProgress(0.42)).toBe(0.42);
    expect(clampProgress(1.8)).toBe(1);
    expect(clampProgress(Number.NaN)).toBe(0);
  });

  it('computes sticky runway progress accurately', () => {
    expect(computeStickyProgress(0, 1400, 900)).toBe(0);
    expect(computeStickyProgress(-250, 1400, 900)).toBeCloseTo(0.5);
    expect(computeStickyProgress(-500, 1400, 900)).toBe(1);
    expect(computeStickyProgress(-800, 1400, 900)).toBe(1);
    expect(computeStickyProgress(-100, 800, 900)).toBe(0);
  });

  it('parses ILO and WEF campaign figures accurately', () => {
    expect(parseAnimatedMetric('12.7M')).toEqual({
      prefix: '',
      value: 12.7,
      decimals: 1,
      suffix: 'M',
    });
    expect(parseAnimatedMetric('2x')).toEqual({
      prefix: '',
      value: 2,
      decimals: 0,
      suffix: 'x',
    });
    expect(parseAnimatedMetric('~3.6%')).toEqual({
      prefix: '~',
      value: 3.6,
      decimals: 1,
      suffix: '%',
    });
    expect(parseAnimatedMetric('26%')).toEqual({
      prefix: '',
      value: 26,
      decimals: 0,
      suffix: '%',
    });
    expect(parseAnimatedMetric('No digits')).toBeNull();
  });

  it('formats interpolated metrics at start, midpoint, and completion', () => {
    const parsed = parseAnimatedMetric('~3.6%')!;
    expect(formatInterpolatedMetric(parsed, 0)).toBe('~0.0%');
    expect(formatInterpolatedMetric(parsed, 1)).toBe('~3.6%');
    const mid = formatInterpolatedMetric(parsed, 0.5);
    expect(mid.startsWith('~')).toBe(true);
    expect(mid.endsWith('%')).toBe(true);
  });
});

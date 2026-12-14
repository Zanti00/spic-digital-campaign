import { describe, expect, it } from 'vitest';
import { ADVOCACY_CARDS } from '../data/advocacyCards';
import {
  buildCardFilename,
  CARD_VARIANT_THEMES,
  formatShareCaption,
  getCardDimensions,
  parsePointMarker,
  wrapCanvasText,
} from './exportAdvocacyCard';

describe('getCardDimensions', () => {
  it('returns 1080x1350 for Facebook 4:5 format', () => {
    expect(getCardDimensions('fb-4x5')).toEqual({ width: 1080, height: 1350 });
  });

  it('returns 1080x1920 for TikTok 9:16 format', () => {
    expect(getCardDimensions('tiktok-9x16')).toEqual({ width: 1080, height: 1920 });
  });
});

describe('buildCardFilename', () => {
  it('builds a clean slugged filename for English Facebook 4:5 cards', () => {
    expect(buildCardFilename('prebunk-red-flags', 'fb-4x5', 'en')).toBe(
      'suriai-prebunk-red-flags-fb-4x5-en.png',
    );
  });

  it('builds a clean slugged filename for Taglish TikTok 9:16 cards', () => {
    expect(buildCardFilename('three-step-habit', 'tiktok-9x16', 'taglish')).toBe(
      'suriai-three-step-habit-tiktok-9x16-taglish.png',
    );
  });

  it('sanitizes unsafe characters and falls back when cardId is empty', () => {
    expect(buildCardFilename('  FDA / Check!! 2024  ', 'fb-4x5', 'en')).toBe(
      'suriai-fda-check-2024-fb-4x5-en.png',
    );
    expect(buildCardFilename('   ', 'tiktok-9x16', 'taglish')).toBe(
      'suriai-card-tiktok-9x16-taglish.png',
    );
  });
});

describe('formatShareCaption', () => {
  const firstCard = ADVOCACY_CARDS[0];
  if (!firstCard) {
    throw new Error('Expected ADVOCACY_CARDS to contain at least one card.');
  }

  it('joins English caption and hashtags cleanly', () => {
    const result = formatShareCaption(firstCard, 'en');
    expect(result).toContain(firstCard.content.en.caption);
    expect(result).toContain('#SuriAI #VerifyBeforeYouShare');
    expect(result).toBe(
      `${firstCard.content.en.caption}\n\n${firstCard.content.en.hashtags.join(' ')}`,
    );
  });

  it('joins Taglish caption and hashtags cleanly', () => {
    const result = formatShareCaption(firstCard, 'taglish');
    expect(result).toContain(firstCard.content.taglish.caption);
    expect(result).toContain('#FactCheckPH #FDAPhilippines');
    expect(result).toBe(
      `${firstCard.content.taglish.caption}\n\n${firstCard.content.taglish.hashtags.join(' ')}`,
    );
  });
});

describe('wrapCanvasText', () => {
  it('keeps short text on a single line', () => {
    expect(wrapCanvasText('Verify before you share', 40)).toEqual(['Verify before you share']);
  });

  it('wraps long sentences within max character width', () => {
    const lines = wrapCanvasText(
      'Check the speaker on official verified channels before sharing any health claim',
      26,
    );
    expect(lines.length).toBeGreaterThan(2);
    for (const line of lines) {
      expect(line.length).toBeLessThanOrEqual(26);
    }
    expect(lines.join(' ')).toBe(
      'Check the speaker on official verified channels before sharing any health claim',
    );
  });

  it('splits a single unbroken long token so it never exceeds max width', () => {
    const lines = wrapCanvasText('https://verification.fda.gov.ph/product-registration', 18);
    expect(lines.length).toBeGreaterThan(1);
    for (const line of lines) {
      expect(line.length).toBeLessThanOrEqual(18);
    }
    expect(lines.join('')).toBe('https://verification.fda.gov.ph/product-registration');
  });

  it('uses an injected measureText function deterministically', () => {
    const fakeMeasure = (value: string) => value.length * 10;
    const lines = wrapCanvasText('Click Check and Confirm', 120, fakeMeasure);
    expect(lines).toEqual(['Click Check', 'and Confirm']);
  });

  it('returns an empty array for blank input or non-positive limits', () => {
    expect(wrapCanvasText('   ', 20)).toEqual([]);
    expect(wrapCanvasText('Hello world', 0)).toEqual([]);
  });
});

describe('parsePointMarker', () => {
  it('extracts genuine sequential step numbers', () => {
    expect(parsePointMarker('1. Check the speaker on official channels.')).toEqual({
      stepNumber: '1',
      text: 'Check the speaker on official channels.',
    });
  });

  it('preserves standard unnumbered points cleanly', () => {
    expect(parsePointMarker('Recycled interviews can be dubbed.')).toEqual({
      stepNumber: null,
      text: 'Recycled interviews can be dubbed.',
    });
  });
});

describe('CARD_VARIANT_THEMES', () => {
  it('assigns a distinct layout variant and theme entry to each advocacy card', () => {
    const variants = ADVOCACY_CARDS.map((card) => card.layoutVariant);
    expect(new Set(variants).size).toBe(ADVOCACY_CARDS.length);
    for (const variant of variants) {
      expect(CARD_VARIANT_THEMES[variant]).toBeDefined();
      expect(CARD_VARIANT_THEMES[variant].headerBg).toMatch(/^#[0-9A-Fa-f]{6}$/);
    }
  });
});

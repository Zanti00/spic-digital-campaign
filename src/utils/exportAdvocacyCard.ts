import type {
  AdvocacyAccentTone,
  AdvocacyCardFormat,
  AdvocacyCardLang,
  AdvocacyCardTemplate,
} from '../types/campaign';

export interface CardDimensions {
  width: number;
  height: number;
}

export interface TonePalette {
  accent: string;
  softTint: string;
  onAccent: string;
}

export interface ParsedPoint {
  stepNumber: string | null;
  text: string;
}

export const ADVOCACY_TONE_PALETTE: Record<AdvocacyAccentTone, TonePalette> = {
  teal: {
    accent: '#0B5D6B',
    softTint: '#E7F2F4',
    onAccent: '#FFFFFF',
  },
  alert: {
    accent: '#B42318',
    softTint: '#FEF2F2',
    onAccent: '#FFFFFF',
  },
  verified: {
    accent: '#15693B',
    softTint: '#E8F5EE',
    onAccent: '#FFFFFF',
  },
  caution: {
    accent: '#9A4D00',
    softTint: '#FFF6E8',
    onAccent: '#FFFFFF',
  },
};

const CANVAS_COLORS = {
  background: '#F8F9FA',
  surface: '#FFFFFF',
  textPrimary: '#11181C',
  textMuted: '#4A5662',
  hairline: '#D6DEE4',
} as const;

export const FDA_PORTAL_HOST = 'verification.fda.gov.ph';

// Returns exact export dimensions for Facebook 4:5 (1080x1350) and TikTok 9:16 (1080x1920).
export function getCardDimensions(format: AdvocacyCardFormat): CardDimensions {
  if (format === 'tiktok-9x16') {
    return { width: 1080, height: 1920 };
  }
  return { width: 1080, height: 1350 };
}

// Builds a clean sanitized PNG filename slug for downloaded advocacy cards.
export function buildCardFilename(
  cardId: string,
  format: AdvocacyCardFormat,
  lang: AdvocacyCardLang,
): string {
  const sanitized = cardId
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  const slug = sanitized.length > 0 ? sanitized : 'card';
  return `suriai-${slug}-${format}-${lang}.png`;
}

// Formats the localized social caption and hashtag block for direct sharing.
export function formatShareCaption(card: AdvocacyCardTemplate, lang: AdvocacyCardLang): string {
  const localized = card.content[lang];
  const caption = localized.caption.trim();
  const hashtags = localized.hashtags
    .map((tag) => tag.trim())
    .filter((tag) => tag.length > 0)
    .join(' ');

  if (!hashtags) {
    return caption;
  }
  return `${caption}\n\n${hashtags}`;
}

// Separates genuine sequential step numbers (e.g., "1. ...") from standard bullet points.
export function parsePointMarker(point: string): ParsedPoint {
  const match = point.trim().match(/^(\d+)\.\s+(.*)$/);
  if (match && match[1] && match[2]) {
    return { stepNumber: match[1], text: match[2] };
  }
  return { stepNumber: null, text: point.trim() };
}

// Deterministic line wrapper supporting either max char count or an injected Canvas measureText callback.
export function wrapCanvasText(
  text: string,
  maxWidth: number,
  measureText: (candidate: string) => number = (candidate) => candidate.length,
): string[] {
  const trimmed = text.trim();
  if (!trimmed || maxWidth <= 0) {
    return [];
  }

  const lines: string[] = [];
  const paragraphs = trimmed.split(/\r?\n/);

  for (const paragraph of paragraphs) {
    const words = paragraph.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      continue;
    }

    let currentLine = '';

    for (const word of words) {
      const candidate = currentLine ? `${currentLine} ${word}` : word;
      if (measureText(candidate) <= maxWidth) {
        currentLine = candidate;
        continue;
      }

      if (currentLine) {
        lines.push(currentLine);
        currentLine = '';
      }

      if (measureText(word) <= maxWidth) {
        currentLine = word;
        continue;
      }

      // Break single oversized tokens (such as long URLs) cleanly so they never clip.
      let chunk = '';
      for (const char of word) {
        const nextChunk = chunk + char;
        if (chunk.length > 0 && measureText(nextChunk) > maxWidth) {
          lines.push(chunk);
          chunk = char;
        } else {
          chunk = nextChunk;
        }
      }
      currentLine = chunk;
    }

    if (currentLine) {
      lines.push(currentLine);
    }
  }

  return lines;
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
): void {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + width - r, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + r);
  ctx.lineTo(x + width, y + height - r);
  ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  ctx.lineTo(x + r, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function triggerFileDownload(href: string, filename: string): void {
  if (!document.body) {
    throw new Error('Document body is unavailable for file download.');
  }
  const link = document.createElement('a');
  link.href = href;
  link.download = filename;
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// Renders a high-resolution editorial civic-health advocacy PNG client-side and triggers download.
export async function downloadAdvocacyCardPng(
  card: AdvocacyCardTemplate,
  format: AdvocacyCardFormat,
  lang: AdvocacyCardLang,
): Promise<void> {
  if (typeof document === 'undefined') {
    throw new Error('PNG export is only available in a browser environment.');
  }

  if (document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed with fallback fonts if font loading status rejects.
    }
  }

  const { width, height } = getCardDimensions(format);
  const isVertical = format === 'tiktok-9x16';
  const palette = ADVOCACY_TONE_PALETTE[card.accentTone];
  const localized = card.content[lang];

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Unable to initialize Canvas 2D context for PNG export.');
  }

  const padX = 88;
  const contentWidth = width - padX * 2;
  const topBarHeight = isVertical ? 32 : 24;

  // 1. Gallery paper background
  ctx.fillStyle = CANVAS_COLORS.background;
  ctx.fillRect(0, 0, width, height);

  // 2. Semantic top accent bar
  ctx.fillStyle = palette.accent;
  ctx.fillRect(0, 0, width, topBarHeight);

  // 3. Header masthead
  const headerY = isVertical ? 128 : 88;
  ctx.textBaseline = 'top';
  ctx.textAlign = 'left';

  ctx.fillStyle = CANVAS_COLORS.textPrimary;
  ctx.font = `700 ${isVertical ? 46 : 40}px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif`;
  ctx.fillText('SuriAI', padX, headerY);

  ctx.fillStyle = CANVAS_COLORS.textMuted;
  ctx.font = `500 ${isVertical ? 24 : 21}px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif`;
  ctx.fillText('Verify Before You Share', padX, headerY + (isVertical ? 54 : 47));

  ctx.textAlign = 'right';
  ctx.fillStyle = palette.accent;
  ctx.font = `600 ${isVertical ? 25 : 22}px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif`;
  ctx.fillText(card.label, width - padX, headerY + (isVertical ? 14 : 11), contentWidth * 0.55);

  // Header hairline divider
  const headerRuleY = headerY + (isVertical ? 104 : 92);
  ctx.fillStyle = CANVAS_COLORS.hairline;
  ctx.fillRect(padX, headerRuleY, contentWidth, 2);

  // 4. Editorial Instrument Serif headline (auto-sized if needed to prevent overflow)
  ctx.textAlign = 'left';
  ctx.fillStyle = CANVAS_COLORS.textPrimary;

  let headlineFontSize = isVertical ? 88 : 74;
  let headlineLineHeight = isVertical ? 98 : 82;
  ctx.font = `400 ${headlineFontSize}px "Instrument Serif", Georgia, serif`;
  let headlineLines = wrapCanvasText(localized.headline, contentWidth, (s) => ctx.measureText(s).width);

  if (headlineLines.length > 3) {
    headlineFontSize = isVertical ? 76 : 64;
    headlineLineHeight = isVertical ? 86 : 72;
    ctx.font = `400 ${headlineFontSize}px "Instrument Serif", Georgia, serif`;
    headlineLines = wrapCanvasText(localized.headline, contentWidth, (s) => ctx.measureText(s).width);
  }

  let cursorY = headerRuleY + (isVertical ? 64 : 44);
  for (const line of headlineLines) {
    ctx.fillText(line, padX, cursorY);
    cursorY += headlineLineHeight;
  }

  // Short semantic rule under headline
  cursorY += isVertical ? 26 : 18;
  ctx.fillStyle = palette.accent;
  ctx.fillRect(padX, cursorY, 96, 6);
  cursorY += isVertical ? 58 : 40;

  // 5. Key points list (dynamically measured so it never collides with CTA or footer)
  const footerHeight = isVertical ? 156 : 124;
  const footerTopY = height - footerHeight;

  const ctaFontSize = isVertical ? 34 : 30;
  const ctaLineHeight = isVertical ? 46 : 40;
  const ctaPadY = isVertical ? 36 : 28;
  const ctaPadX = 36;
  const ctaAccentWidth = 10;
  ctx.font = `700 ${ctaFontSize}px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif`;
  const ctaLines = wrapCanvasText(
    localized.callToAction,
    contentWidth - ctaPadX * 2 - ctaAccentWidth,
    (s) => ctx.measureText(s).width,
  );
  const ctaBoxHeight = ctaLines.length * ctaLineHeight + ctaPadY * 2;
  const ctaTopY = footerTopY - (isVertical ? 52 : 34) - ctaBoxHeight;

  const maxPointsBottomY = ctaTopY - (isVertical ? 44 : 28);
  const availablePointsHeight = maxPointsBottomY - cursorY;

  let pointFontSize = isVertical ? 36 : 31;
  let pointLineHeight = isVertical ? 50 : 42;
  let pointGap = isVertical ? 44 : 28;
  const markerColumnWidth = 52;
  const pointTextWidth = contentWidth - markerColumnWidth;

  const measurePointsBlock = (fontSize: number, lineHeight: number, gap: number) => {
    ctx.font = `500 ${fontSize}px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif`;
    const parsedItems = localized.points.map((raw) => {
      const parsed = parsePointMarker(raw);
      const wrapped = wrapCanvasText(parsed.text, pointTextWidth, (s) => ctx.measureText(s).width);
      return { parsed, wrapped };
    });
    const totalHeight = parsedItems.reduce(
      (sum, item, idx) => sum + item.wrapped.length * lineHeight + (idx > 0 ? gap : 0),
      0,
    );
    return { parsedItems, totalHeight };
  };

  let measured = measurePointsBlock(pointFontSize, pointLineHeight, pointGap);
  if (measured.totalHeight > availablePointsHeight) {
    pointFontSize = isVertical ? 32 : 27;
    pointLineHeight = isVertical ? 44 : 36;
    pointGap = isVertical ? 32 : 20;
    measured = measurePointsBlock(pointFontSize, pointLineHeight, pointGap);
  }

  for (let i = 0; i < measured.parsedItems.length; i += 1) {
    const item = measured.parsedItems[i];
    if (!item) continue;

    if (i > 0) {
      const ruleY = cursorY - Math.round(pointGap / 2);
      ctx.fillStyle = CANVAS_COLORS.hairline;
      ctx.fillRect(padX, ruleY, contentWidth, 1);
    }

    // Draw step numeral (when genuine sequential step) or clean geometric accent marker
    if (item.parsed.stepNumber) {
      ctx.fillStyle = palette.accent;
      ctx.font = `700 ${pointFontSize}px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif`;
      ctx.fillText(item.parsed.stepNumber, padX, cursorY);
    } else {
      ctx.fillStyle = palette.accent;
      const barTop = cursorY + Math.round(pointFontSize * 0.22);
      ctx.fillRect(padX + 4, barTop, 16, 16);
    }

    ctx.fillStyle = CANVAS_COLORS.textPrimary;
    ctx.font = `500 ${pointFontSize}px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif`;
    for (const line of item.wrapped) {
      ctx.fillText(line, padX + markerColumnWidth, cursorY);
      cursorY += pointLineHeight;
    }

    cursorY += pointGap;
  }

  // 6. Highlighted CTA callout bar (single-level tint + left accent border)
  ctx.save();
  drawRoundedRectPath(ctx, padX, ctaTopY, contentWidth, ctaBoxHeight, 12);
  ctx.fillStyle = palette.softTint;
  ctx.fill();
  ctx.clip();
  ctx.fillStyle = palette.accent;
  ctx.fillRect(padX, ctaTopY, ctaAccentWidth, ctaBoxHeight);
  ctx.restore();

  ctx.fillStyle = CANVAS_COLORS.textPrimary;
  ctx.font = `700 ${ctaFontSize}px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif`;
  let ctaTextY = ctaTopY + ctaPadY;
  for (const line of ctaLines) {
    ctx.fillText(line, padX + ctaAccentWidth + ctaPadX - 6, ctaTextY);
    ctaTextY += ctaLineHeight;
  }

  // 7. Attribution footer with FDA verification host
  ctx.fillStyle = CANVAS_COLORS.hairline;
  ctx.fillRect(padX, footerTopY, contentWidth, 2);

  const footerTextY = footerTopY + (isVertical ? 34 : 26);
  ctx.fillStyle = CANVAS_COLORS.textMuted;
  ctx.font = `500 ${isVertical ? 23 : 20}px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif`;
  const sourceLines = wrapCanvasText(localized.footerSource, contentWidth, (s) => ctx.measureText(s).width);
  let sourceY = footerTextY;
  for (const line of sourceLines) {
    ctx.fillText(line, padX, sourceY);
    sourceY += isVertical ? 32 : 28;
  }

  ctx.fillStyle = palette.accent;
  ctx.font = `700 ${isVertical ? 24 : 21}px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif`;
  ctx.fillText(FDA_PORTAL_HOST, padX, sourceY + (isVertical ? 8 : 4));

  // 8. Export PNG via toBlob with toDataURL fallback
  const filename = buildCardFilename(card.id, format, lang);

  const blob = await new Promise<Blob | null>((resolve) => {
    try {
      canvas.toBlob((result) => resolve(result), 'image/png');
    } catch {
      resolve(null);
    }
  });

  if (blob) {
    const objectUrl = URL.createObjectURL(blob);
    try {
      triggerFileDownload(objectUrl, filename);
    } finally {
      window.setTimeout(() => {
        URL.revokeObjectURL(objectUrl);
      }, 1000);
    }
    return;
  }

  try {
    const dataUrl = canvas.toDataURL('image/png');
    triggerFileDownload(dataUrl, filename);
  } catch {
    throw new Error('Browser blocked PNG generation. Try taking a screenshot or copying the caption.');
  }
}

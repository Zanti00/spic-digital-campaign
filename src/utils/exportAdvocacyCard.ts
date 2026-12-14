import type {
  AdvocacyAccentTone,
  AdvocacyCardFormat,
  AdvocacyCardLang,
  AdvocacyCardTemplate,
  AdvocacyCardVariant,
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

export interface CardVariantTheme {
  canvasBg: string;
  headerBg: string;
  headerText: string;
  headerMuted: string;
  headerTopic: string;
  topBarColor: string;
  bodyBg: string;
  bodyText: string;
  dividerColor: string;
  markerBg: string;
  markerText: string;
  rowSurfaceBg: string | null;
  ctaBg: string;
  ctaStripe: string | null;
  ctaText: string;
  footerBg: string;
  footerText: string;
  footerLink: string;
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

export const CARD_VARIANT_THEMES: Record<AdvocacyCardVariant, CardVariantTheme> = {
  'split-alert': {
    canvasBg: '#F8F9FA',
    headerBg: '#11181C',
    headerText: '#F8F9FA',
    headerMuted: '#A5B2BF',
    headerTopic: '#F97066',
    topBarColor: '#B42318',
    bodyBg: '#F8F9FA',
    bodyText: '#11181C',
    dividerColor: '#D6DEE4',
    markerBg: '#B42318',
    markerText: '#FFFFFF',
    rowSurfaceBg: null,
    ctaBg: '#FEF2F2',
    ctaStripe: '#B42318',
    ctaText: '#11181C',
    footerBg: '#FFFFFF',
    footerText: '#4A5662',
    footerLink: '#B42318',
  },
  'step-blocks': {
    canvasBg: '#E7F2F4',
    headerBg: '#0B5D6B',
    headerText: '#FFFFFF',
    headerMuted: '#D9EEF2',
    headerTopic: '#FFFFFF',
    topBarColor: '#084752',
    bodyBg: '#E7F2F4',
    bodyText: '#11181C',
    dividerColor: '#C5DDE2',
    markerBg: '#E7F2F4',
    markerText: '#0B5D6B',
    rowSurfaceBg: '#FFFFFF',
    ctaBg: '#0B5D6B',
    ctaStripe: null,
    ctaText: '#FFFFFF',
    footerBg: '#FFFFFF',
    footerText: '#4A5662',
    footerLink: '#0B5D6B',
  },
  'clinical-registry': {
    canvasBg: '#FFFFFF',
    headerBg: '#E8F5EE',
    headerText: '#11181C',
    headerMuted: '#3E5247',
    headerTopic: '#15693B',
    topBarColor: '#15693B',
    bodyBg: '#FFFFFF',
    bodyText: '#11181C',
    dividerColor: '#D6DEE4',
    markerBg: '#15693B',
    markerText: '#FFFFFF',
    rowSurfaceBg: null,
    ctaBg: '#E8F5EE',
    ctaStripe: '#15693B',
    ctaText: '#11181C',
    footerBg: '#F8F9FA',
    footerText: '#4A5662',
    footerLink: '#15693B',
  },
  'dark-civic': {
    canvasBg: '#0E1318',
    headerBg: '#0E1318',
    headerText: '#F1F5F8',
    headerMuted: '#A5B2BF',
    headerTopic: '#F5B041',
    topBarColor: '#F5B041',
    bodyBg: '#0E1318',
    bodyText: '#F1F5F8',
    dividerColor: '#273442',
    markerBg: '#F5B041',
    markerText: '#0E1318',
    rowSurfaceBg: null,
    ctaBg: '#1C2530',
    ctaStripe: '#F5B041',
    ctaText: '#F5B041',
    footerBg: '#151C24',
    footerText: '#A5B2BF',
    footerLink: '#38A3B5',
  },
};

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

function downloadBlobAsPng(blob: Blob, filename: string): void {
  const objectUrl = URL.createObjectURL(blob);
  try {
    triggerFileDownload(objectUrl, filename);
  } finally {
    window.setTimeout(() => {
      URL.revokeObjectURL(objectUrl);
    }, 1000);
  }
}

// Draws the bespoke synthetic-waveform strip used on the split-alert deepfake warning card.
function drawWaveformBanner(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
): void {
  drawRoundedRectPath(ctx, x, y, width, height, 12);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.strokeStyle = '#D6DEE4';
  ctx.lineWidth = 2;
  ctx.stroke();

  const barHeights = [20, 38, 26, 52, 34, 22, 46, 28, 18, 44, 60, 36, 58, 42, 64, 30, 50, 24];
  const barWidth = 10;
  const barGap = 10;
  const startX = x + 36;
  const centerY = y + height / 2;

  for (let i = 0; i < barHeights.length; i += 1) {
    const h = barHeights[i] ?? 24;
    const bx = startX + i * (barWidth + barGap);
    if (bx + barWidth > x + width - 36) break;
    ctx.fillStyle = i >= 10 ? '#B42318' : '#4A5662';
    drawRoundedRectPath(ctx, bx, centerY - h / 2, barWidth, h, 4);
    ctx.fill();
  }
}

// Draws the schematic FDA verification search bar used on the clinical-registry card.
function drawFdaSearchBar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  label: string,
): void {
  drawRoundedRectPath(ctx, x, y, width, height, 12);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.strokeStyle = '#15693B';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Magnifier icon
  const iconCx = x + 38;
  const iconCy = y + height / 2;
  ctx.strokeStyle = '#15693B';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(iconCx, iconCy - 2, 11, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(iconCx + 8, iconCy + 6);
  ctx.lineTo(iconCx + 16, iconCy + 14);
  ctx.stroke();

  ctx.fillStyle = '#11181C';
  ctx.font = '600 22px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif';
  ctx.fillText(FDA_PORTAL_HOST, x + 70, y + Math.round((height - 26) / 2));

  ctx.textAlign = 'right';
  ctx.fillStyle = '#15693B';
  ctx.font = '700 18px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif';
  ctx.fillText(label, x + width - 24, y + Math.round((height - 20) / 2));
  ctx.textAlign = 'left';
}

// Draws the biometric likeness & privacy-lock emblem on the dark-civic card.
function drawLikenessLockEmblem(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
): void {
  drawRoundedRectPath(ctx, x, y, size, size, 16);
  ctx.fillStyle = '#1C2530';
  ctx.fill();
  ctx.strokeStyle = '#273442';
  ctx.lineWidth = 2;
  ctx.stroke();

  const cx = x + size / 2;
  const cy = y + size / 2;
  ctx.strokeStyle = '#38A3B5';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.34, 0, Math.PI * 2);
  ctx.stroke();

  // Waveform bars inside circle
  const wave = [14, 28, 42, 24, 34, 18];
  for (let i = 0; i < wave.length; i += 1) {
    const bh = wave[i] ?? 18;
    const bx = cx - 26 + i * 10;
    ctx.fillStyle = i % 2 === 0 ? '#F5B041' : '#38A3B5';
    drawRoundedRectPath(ctx, bx, cy - bh / 2, 5, bh, 2);
    ctx.fill();
  }
}

// Renders a distinct Canva-reference-inspired editorial civic-health PNG client-side and downloads it.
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
  const theme = CARD_VARIANT_THEMES[card.layoutVariant];
  const localized = card.content[lang];
  const filename = buildCardFilename(card.id, format, lang);

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Unable to initialize Canvas 2D context for PNG export.');
  }

  const padX = 76;
  const contentWidth = width - padX * 2;
  const topBarHeight = isVertical ? 22 : 16;

  // 1. Base canvas background
  ctx.fillStyle = theme.canvasBg;
  ctx.fillRect(0, 0, width, height);

  // 2. Measure headline first to size distinct header blocks accurately
  ctx.textBaseline = 'top';
  ctx.textAlign = 'left';

  const headlineMaxWidth =
    card.layoutVariant === 'dark-civic' ? contentWidth - 176 : contentWidth;
  let headlineFontSize = isVertical ? 76 : 64;
  let headlineLineHeight = isVertical ? 84 : 70;
  ctx.font = `400 ${headlineFontSize}px "Instrument Serif", Georgia, serif`;
  let headlineLines = wrapCanvasText(
    localized.headline,
    headlineMaxWidth,
    (s) => ctx.measureText(s).width,
  );

  if (headlineLines.length > 3) {
    headlineFontSize = isVertical ? 66 : 56;
    headlineLineHeight = isVertical ? 74 : 62;
    ctx.font = `400 ${headlineFontSize}px "Instrument Serif", Georgia, serif`;
    headlineLines = wrapCanvasText(
      localized.headline,
      headlineMaxWidth,
      (s) => ctx.measureText(s).width,
    );
  }

  const headerTopY = isVertical ? 96 : 64;
  const headlineStartY = headerTopY + (isVertical ? 116 : 96);
  const headlineHeight = headlineLines.length * headlineLineHeight;

  const extraHeaderBottom =
    card.layoutVariant === 'clinical-registry'
      ? isVertical
        ? 112
        : 92
      : isVertical
        ? 54
        : 40;
  const headerBlockHeight = headlineStartY + headlineHeight + extraHeaderBottom;

  // 3. Header block background + top bar
  ctx.fillStyle = theme.headerBg;
  ctx.fillRect(0, 0, width, headerBlockHeight);

  ctx.fillStyle = theme.topBarColor;
  ctx.fillRect(0, 0, width, topBarHeight);

  // 4. Masthead
  ctx.fillStyle = theme.headerText;
  ctx.font = `700 ${isVertical ? 40 : 34}px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif`;
  ctx.fillText('SuriAI', padX, headerTopY);

  ctx.fillStyle = theme.headerMuted;
  ctx.font = `500 ${isVertical ? 22 : 19}px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif`;
  ctx.fillText('Verify Before You Share', padX, headerTopY + (isVertical ? 48 : 42));

  ctx.textAlign = 'right';
  ctx.fillStyle = theme.headerTopic;
  ctx.font = `700 ${isVertical ? 23 : 20}px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif`;
  ctx.fillText(card.label, width - padX, headerTopY + 10, contentWidth * 0.56);
  ctx.textAlign = 'left';

  // 5. Editorial headline (+ optional dark-civic emblem on the right)
  ctx.fillStyle = theme.headerText;
  ctx.font = `400 ${headlineFontSize}px "Instrument Serif", Georgia, serif`;
  let cursorY = headlineStartY;
  for (const line of headlineLines) {
    ctx.fillText(line, padX, cursorY);
    cursorY += headlineLineHeight;
  }

  if (card.layoutVariant === 'dark-civic') {
    const emblemSize = isVertical ? 148 : 132;
    drawLikenessLockEmblem(ctx, width - padX - emblemSize, headlineStartY, emblemSize);
  }

  // 6. Variant-specific transitional band or visual motif
  let bodyStartY = headerBlockHeight;
  if (card.layoutVariant === 'split-alert') {
    const bandHeight = isVertical ? 68 : 56;
    ctx.fillStyle = '#B42318';
    ctx.fillRect(0, bodyStartY, width, bandHeight);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `700 ${isVertical ? 24 : 21}px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif`;
    ctx.fillText(localized.bandLabel, padX, bodyStartY + Math.round((bandHeight - 24) / 2));
    bodyStartY += bandHeight + (isVertical ? 36 : 24);

    const waveHeight = isVertical ? 116 : 92;
    drawWaveformBanner(ctx, padX, bodyStartY, contentWidth, waveHeight);
    bodyStartY += waveHeight + (isVertical ? 38 : 26);
  } else if (card.layoutVariant === 'clinical-registry') {
    const barHeight = isVertical ? 66 : 56;
    drawFdaSearchBar(
      ctx,
      padX,
      headlineStartY + headlineHeight + (isVertical ? 24 : 18),
      contentWidth,
      barHeight,
      card.layoutVariant === 'clinical-registry' ? 'CPR / LTO' : '',
    );
    bodyStartY += isVertical ? 40 : 28;
  } else if (card.layoutVariant === 'dark-civic') {
    ctx.fillStyle = '#F5B041';
    ctx.fillRect(padX, bodyStartY - (isVertical ? 22 : 16), 96, 6);
    bodyStartY += isVertical ? 22 : 14;
  } else {
    bodyStartY += isVertical ? 42 : 28;
  }

  // 7. Footer & CTA geometry reserved up front
  const footerHeight = isVertical ? 168 : 128;
  const footerTopY = height - footerHeight;

  const ctaFontSize = isVertical ? 32 : 28;
  const ctaLineHeight = isVertical ? 44 : 38;
  const ctaPadY = isVertical ? 32 : 24;
  const ctaPadX = 34;
  const ctaStripeWidth = theme.ctaStripe ? 12 : 0;
  ctx.font = `700 ${ctaFontSize}px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif`;
  const ctaLines = wrapCanvasText(
    localized.callToAction,
    contentWidth - ctaPadX * 2 - ctaStripeWidth,
    (s) => ctx.measureText(s).width,
  );
  const ctaBoxHeight = ctaLines.length * ctaLineHeight + ctaPadY * 2;
  const ctaTopY = footerTopY - (isVertical ? 44 : 28) - ctaBoxHeight;

  // 8. Key points / step blocks
  const maxPointsBottomY = ctaTopY - (isVertical ? 36 : 24);
  const availablePointsHeight = maxPointsBottomY - bodyStartY;

  let pointFontSize = isVertical ? 34 : 29;
  let pointLineHeight = isVertical ? 46 : 39;
  let pointGap = isVertical ? 34 : 22;
  const isStepBlocks = card.layoutVariant === 'step-blocks';
  const rowPadY = isStepBlocks ? (isVertical ? 24 : 18) : 0;
  const rowPadX = isStepBlocks ? 28 : 0;
  const markerColWidth = isStepBlocks ? 64 : 46;
  const pointTextWidth = contentWidth - rowPadX * 2 - markerColWidth;

  const measurePointsBlock = (fontSize: number, lineHeight: number, gap: number) => {
    ctx.font = `500 ${fontSize}px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif`;
    const items = localized.points.map((raw) => {
      const parsed = parsePointMarker(raw);
      const wrapped = wrapCanvasText(parsed.text, pointTextWidth, (s) => ctx.measureText(s).width);
      const rowHeight = Math.max(wrapped.length * lineHeight, isStepBlocks ? 46 : 0) + rowPadY * 2;
      return { parsed, wrapped, rowHeight };
    });
    const totalHeight = items.reduce(
      (sum, item, idx) => sum + item.rowHeight + (idx > 0 ? gap : 0),
      0,
    );
    return { items, totalHeight };
  };

  let measured = measurePointsBlock(pointFontSize, pointLineHeight, pointGap);
  if (measured.totalHeight > availablePointsHeight) {
    pointFontSize = isVertical ? 30 : 25;
    pointLineHeight = isVertical ? 40 : 34;
    pointGap = isVertical ? 24 : 16;
    measured = measurePointsBlock(pointFontSize, pointLineHeight, pointGap);
  }

  cursorY = bodyStartY;
  for (let i = 0; i < measured.items.length; i += 1) {
    const item = measured.items[i];
    if (!item) continue;

    if (isStepBlocks && theme.rowSurfaceBg) {
      drawRoundedRectPath(ctx, padX, cursorY, contentWidth, item.rowHeight, 14);
      ctx.fillStyle = theme.rowSurfaceBg;
      ctx.fill();

      const badgeSize = 44;
      const badgeX = padX + rowPadX;
      const badgeY = cursorY + rowPadY;
      drawRoundedRectPath(ctx, badgeX, badgeY, badgeSize, badgeSize, 10);
      ctx.fillStyle = theme.markerBg;
      ctx.fill();

      ctx.textAlign = 'center';
      ctx.fillStyle = theme.markerText;
      ctx.font = '700 24px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif';
      ctx.fillText(item.parsed.stepNumber ?? String(i + 1), badgeX + badgeSize / 2, badgeY + 9);
      ctx.textAlign = 'left';
    } else {
      if (i > 0) {
        const ruleY = cursorY - Math.round(pointGap / 2);
        ctx.fillStyle = theme.dividerColor;
        ctx.fillRect(padX, ruleY, contentWidth, 1);
      }

      ctx.fillStyle = theme.markerBg;
      const squareSize = 14;
      drawRoundedRectPath(
        ctx,
        padX + 4,
        cursorY + Math.round(pointFontSize * 0.28),
        squareSize,
        squareSize,
        3,
      );
      ctx.fill();
    }

    ctx.fillStyle = theme.bodyText;
    ctx.font = `500 ${pointFontSize}px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif`;
    let textY = cursorY + rowPadY;
    for (const line of item.wrapped) {
      ctx.fillText(line, padX + rowPadX + markerColWidth, textY);
      textY += pointLineHeight;
    }

    cursorY += item.rowHeight + pointGap;
  }

  // 9. Callout bar
  ctx.save();
  drawRoundedRectPath(ctx, padX, ctaTopY, contentWidth, ctaBoxHeight, 12);
  ctx.fillStyle = theme.ctaBg;
  ctx.fill();
  if (theme.ctaStripe) {
    ctx.clip();
    ctx.fillStyle = theme.ctaStripe;
    ctx.fillRect(padX, ctaTopY, ctaStripeWidth, ctaBoxHeight);
  }
  ctx.restore();

  ctx.fillStyle = theme.ctaText;
  ctx.font = `700 ${ctaFontSize}px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif`;
  let ctaTextY = ctaTopY + ctaPadY;
  for (const line of ctaLines) {
    ctx.fillText(line, padX + ctaStripeWidth + ctaPadX, ctaTextY);
    ctaTextY += ctaLineHeight;
  }

  // 10. Footer band
  ctx.fillStyle = theme.footerBg;
  ctx.fillRect(0, footerTopY, width, footerHeight);
  ctx.fillStyle = theme.dividerColor;
  ctx.fillRect(0, footerTopY, width, 1);

  const footerTextY = footerTopY + (isVertical ? 36 : 26);
  ctx.fillStyle = theme.footerText;
  ctx.font = `500 ${isVertical ? 22 : 19}px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif`;
  const sourceLines = wrapCanvasText(
    localized.footerSource,
    contentWidth,
    (s) => ctx.measureText(s).width,
  );
  let sourceY = footerTextY;
  for (const line of sourceLines) {
    ctx.fillText(line, padX, sourceY);
    sourceY += isVertical ? 30 : 26;
  }

  ctx.fillStyle = theme.footerLink;
  ctx.font = `700 ${isVertical ? 24 : 21}px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif`;
  ctx.fillText(FDA_PORTAL_HOST, padX, sourceY + (isVertical ? 8 : 4));

  // 11. Export PNG via toBlob with toDataURL fallback
  const blob = await new Promise<Blob | null>((resolve) => {
    try {
      canvas.toBlob((result) => resolve(result), 'image/png');
    } catch {
      resolve(null);
    }
  });

  if (blob) {
    downloadBlobAsPng(blob, filename);
    return;
  }

  try {
    const dataUrl = canvas.toDataURL('image/png');
    triggerFileDownload(dataUrl, filename);
  } catch {
    throw new Error(
      'Browser blocked PNG generation. Try taking a screenshot or copying the caption.',
    );
  }
}

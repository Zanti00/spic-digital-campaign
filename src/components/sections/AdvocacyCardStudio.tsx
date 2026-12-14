import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import { ADVOCACY_CARDS } from '../../data/advocacyCards';
import { useClipboard } from '../../hooks/useClipboard';
import type { AdvocacyCardFormat, AdvocacyCardLang } from '../../types/campaign';
import {
  ADVOCACY_TONE_PALETTE,
  buildCardFilename,
  downloadAdvocacyCardPng,
  FDA_PORTAL_HOST,
  formatShareCaption,
  getCardDimensions,
  parsePointMarker,
} from '../../utils/exportAdvocacyCard';
import { ScrollReveal } from '../ui/ScrollReveal';
import { SectionShell } from '../ui/SectionShell';
import { SegmentedControl, type SegmentedOption } from '../ui/SegmentedControl';
import { StatusCallout } from '../ui/StatusCallout';

const FORMAT_OPTIONS: ReadonlyArray<SegmentedOption<AdvocacyCardFormat>> = [
  { value: 'fb-4x5', label: 'Facebook 4:5' },
  { value: 'tiktok-9x16', label: 'TikTok 9:16' },
];

const LANG_OPTIONS: ReadonlyArray<SegmentedOption<AdvocacyCardLang>> = [
  { value: 'en', label: 'English' },
  { value: 'taglish', label: 'Taglish' },
];

const CARD_OPTIONS: ReadonlyArray<SegmentedOption<string>> = ADVOCACY_CARDS.map((card) => ({
  value: card.id,
  label: card.label,
}));

export function AdvocacyCardStudio() {
  const defaultCard = ADVOCACY_CARDS[0];
  const [selectedCardId, setSelectedCardId] = useState<string>(defaultCard?.id ?? '');
  const [format, setFormat] = useState<AdvocacyCardFormat>('fb-4x5');
  const [lang, setLang] = useState<AdvocacyCardLang>('en');

  const [exportStatus, setExportStatus] = useState<'idle' | 'exporting' | 'done'>('idle');
  const [exportError, setExportError] = useState<string | null>(null);
  const [downloadedFilename, setDownloadedFilename] = useState<string | null>(null);

  const exportTimerRef = useRef<number | null>(null);
  const { copied, error: clipboardError, copyText } = useClipboard(2500);

  useEffect(() => {
    return () => {
      if (exportTimerRef.current !== null && typeof window !== 'undefined') {
        window.clearTimeout(exportTimerRef.current);
      }
    };
  }, []);

  const selectedCard = useMemo(
    () => ADVOCACY_CARDS.find((card) => card.id === selectedCardId) ?? defaultCard,
    [selectedCardId, defaultCard],
  );

  if (!selectedCard) {
    return null;
  }

  const localized = selectedCard.content[lang];
  const palette = ADVOCACY_TONE_PALETTE[selectedCard.accentTone];
  const dimensions = getCardDimensions(format);
  const formattedCaption = formatShareCaption(selectedCard, lang);
  const isVertical = format === 'tiktok-9x16';

  const handleDownloadPng = async () => {
    if (exportStatus === 'exporting') return;

    if (exportTimerRef.current !== null && typeof window !== 'undefined') {
      window.clearTimeout(exportTimerRef.current);
      exportTimerRef.current = null;
    }

    setExportError(null);
    setExportStatus('exporting');

    const expectedFilename = buildCardFilename(selectedCard.id, format, lang);

    try {
      await downloadAdvocacyCardPng(selectedCard, format, lang);
      setDownloadedFilename(expectedFilename);
      setExportStatus('done');

      if (typeof window !== 'undefined') {
        exportTimerRef.current = window.setTimeout(() => {
          setExportStatus('idle');
          exportTimerRef.current = null;
        }, 2500);
      }
    } catch (err) {
      setExportStatus('idle');
      const fallbackMessage =
        'Unable to export PNG in this browser. You can capture a screenshot of the card preview or copy the caption below.';
      setExportError(err instanceof Error && err.message ? err.message : fallbackMessage);
    }
  };

  const handleCopyCaption = async () => {
    await copyText(formattedCaption);
  };

  const liveAnnouncement =
    exportStatus === 'done' && downloadedFilename
      ? `PNG downloaded: ${downloadedFilename}`
      : copied
        ? 'Caption and hashtags copied to clipboard.'
        : '';

  return (
    <SectionShell
      id="share"
      title="Share verified health habits"
      subtitle="Export high-resolution Facebook or TikTok advocacy cards in English or Taglish and copy ready-to-post captions for your family and community channels."
    >
      <div className="grid grid-cols-1 items-start gap-8 overflow-x-clip lg:grid-cols-12 lg:gap-10">
        {/* Left column: WYSIWYG high-contrast editorial card preview */}
        <ScrollReveal variant="left" delayMs={40} className="flex flex-col items-center lg:col-span-5">
          <div
            className={`flex w-full flex-col rounded-lg border border-[var(--border-hairline)] bg-[#F8F9FA] text-[#11181C] shadow-xs ${
              isVertical
                ? 'aspect-[9/16] max-w-[296px] sm:max-w-[310px]'
                : 'aspect-[4/5] max-w-[400px]'
            }`}
            aria-label={`Live preview of ${selectedCard.label} card in ${
              isVertical ? 'TikTok 9:16' : 'Facebook 4:5'
            } format (${lang === 'en' ? 'English' : 'Taglish'})`}
          >
            {/* Semantic top accent bar */}
            <div
              className={
                isVertical
                  ? 'h-2.5 w-full shrink-0 rounded-t-[7px]'
                  : 'h-2 w-full shrink-0 rounded-t-[7px]'
              }
              style={{ backgroundColor: palette.accent }}
              aria-hidden="true"
            />

            {/* Inner poster composition matching Canvas 2D renderer */}
            <div
              className={`flex flex-1 flex-col justify-between ${
                isVertical ? 'px-4 py-4 sm:px-5 sm:py-5' : 'px-4 py-4 sm:px-6 sm:py-5'
              }`}
            >
              <div>
                {/* Masthead */}
                <div className="flex items-baseline justify-between gap-2 border-b border-[#D6DEE4] pb-2">
                  <div className="min-w-0">
                    <p className="text-[14px] leading-tight font-bold tracking-[-0.02em] text-[#11181C] sm:text-[15px]">
                      SuriAI
                    </p>
                    <p className="text-[11px] leading-tight font-medium text-[#4A5662]">
                      Verify Before You Share
                    </p>
                  </div>
                  <p
                    className="max-w-[55%] text-right text-[11px] leading-tight font-semibold"
                    style={{ color: palette.accent }}
                  >
                    {selectedCard.label}
                  </p>
                </div>

                {/* Editorial headline */}
                <h3
                  className={`font-display font-normal tracking-[-0.02em] text-[#11181C] ${
                    isVertical
                      ? 'mt-3.5 text-[21px] leading-[1.12] sm:mt-4 sm:text-[22px]'
                      : 'mt-2.5 text-[21px] leading-[1.1] sm:mt-3.5 sm:text-[24px]'
                  }`}
                >
                  {localized.headline}
                </h3>

                <div
                  className="mt-2 h-1 w-10"
                  style={{ backgroundColor: palette.accent }}
                  aria-hidden="true"
                />

                {/* Key points */}
                <ul className={isVertical ? 'mt-3.5 space-y-2.5' : 'mt-2.5 space-y-2 sm:mt-3'}>
                  {localized.points.map((rawPoint, index) => {
                    const parsed = parsePointMarker(rawPoint);
                    return (
                      <li
                        key={rawPoint}
                        className={`flex items-start gap-2.5 ${
                          index > 0 ? 'border-t border-[#D6DEE4] pt-2' : ''
                        }`}
                      >
                        {parsed.stepNumber ? (
                          <span
                            className="tabular-nums w-4 shrink-0 text-[12px] leading-[1.38] font-bold"
                            style={{ color: palette.accent }}
                          >
                            {parsed.stepNumber}
                          </span>
                        ) : (
                          <span
                            className="mt-1.5 h-2 w-2 shrink-0"
                            style={{ backgroundColor: palette.accent }}
                            aria-hidden="true"
                          />
                        )}
                        <span className="text-[12px] leading-[1.35] font-medium text-[#11181C] sm:text-[12.5px]">
                          {parsed.text}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Highlighted CTA callout + attribution footer */}
              <div className="mt-3 space-y-2">
                <div
                  className="rounded-r-md border-l-4 px-3 py-2"
                  style={{
                    backgroundColor: palette.softTint,
                    borderLeftColor: palette.accent,
                  }}
                >
                  <p className="text-[11.5px] leading-[1.32] font-bold text-[#11181C] sm:text-[12px]">
                    {localized.callToAction}
                  </p>
                </div>

                <div className="border-t border-[#D6DEE4] pt-2">
                  <p className="text-[10.5px] leading-[1.32] font-medium text-[#4A5662]">
                    {localized.footerSource}
                  </p>
                  <p
                    className="mt-0.5 text-[11px] leading-tight font-bold"
                    style={{ color: palette.accent }}
                  >
                    {FDA_PORTAL_HOST}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <p className="text-sm-scale tabular-nums mt-3 text-center text-[var(--text-muted)]">
            {dimensions.width} × {dimensions.height} px PNG ·{' '}
            {isVertical ? 'TikTok 9:16' : 'Facebook 4:5'} ·{' '}
            {lang === 'en' ? 'English' : 'Taglish'}
          </p>
        </ScrollReveal>

        {/* Right column: Studio controls, caption preview, and single primary CTA */}
        <ScrollReveal variant="right" delayMs={80} className="space-y-6 lg:col-span-7">
          {/* Card topic selector */}
          <div className="space-y-2">
            <p className="text-sm-scale font-semibold text-[var(--text-primary)]">
              Advocacy card topic
            </p>
            <SegmentedControl
              options={CARD_OPTIONS}
              value={selectedCard.id}
              onChange={(nextId) => {
                setSelectedCardId(nextId);
                setExportError(null);
              }}
              ariaLabel="Choose advocacy card topic"
              mode="radio"
              idPrefix="advocacy-card"
            />
          </div>

          {/* Platform format + Language selectors */}
          <div className="flex flex-wrap items-start gap-6 border-t border-[var(--border-hairline)] pt-5">
            <div className="space-y-2">
              <p className="text-sm-scale font-semibold text-[var(--text-primary)]">
                Platform format
              </p>
              <SegmentedControl
                options={FORMAT_OPTIONS}
                value={format}
                onChange={(nextFormat) => {
                  setFormat(nextFormat);
                  setExportError(null);
                }}
                ariaLabel="Choose social platform format"
                mode="radio"
                idPrefix="advocacy-format"
              />
            </div>

            <div className="space-y-2">
              <p className="text-sm-scale font-semibold text-[var(--text-primary)]">
                Card and caption language
              </p>
              <SegmentedControl
                options={LANG_OPTIONS}
                value={lang}
                onChange={(nextLang) => {
                  setLang(nextLang);
                  setExportError(null);
                }}
                ariaLabel="Choose card and caption language"
                mode="radio"
                idPrefix="advocacy-lang"
              />
            </div>
          </div>

          {/* Ready-to-share caption box */}
          <div className="space-y-2 border-t border-[var(--border-hairline)] pt-5">
            <label
              htmlFor="share-caption-preview"
              className="text-sm-scale block font-semibold text-[var(--text-primary)]"
            >
              Ready-to-post caption and hashtags
            </label>
            <textarea
              id="share-caption-preview"
              readOnly
              value={formattedCaption}
              rows={5}
              className="text-sm-scale block w-full resize-y rounded-md border border-[var(--border-hairline)] bg-[var(--bg-tint)] px-4 py-3 text-[var(--text-primary)]"
            />
          </div>

          {/* Action row: ONE primary filled CTA + secondary copy button */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={handleDownloadPng}
              disabled={exportStatus === 'exporting'}
              aria-busy={exportStatus === 'exporting'}
              className="transition-interactive text-sm-scale inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-md bg-[var(--accent-primary)] px-5 py-2.5 font-semibold text-[var(--text-on-accent)] hover:bg-[var(--accent-primary-hover)] active:scale-[0.98] disabled:cursor-wait disabled:opacity-75"
            >
              {exportStatus === 'done' ? (
                <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
              ) : (
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span>
                {exportStatus === 'exporting'
                  ? 'Preparing PNG...'
                  : exportStatus === 'done'
                    ? 'PNG downloaded'
                    : 'Download PNG'}
              </span>
            </button>

            <button
              type="button"
              onClick={handleCopyCaption}
              className="transition-interactive text-sm-scale inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2.5 font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] active:scale-[0.98]"
            >
              {copied ? (
                <Check
                  className="h-4 w-4 shrink-0 text-[var(--semantic-verified)]"
                  aria-hidden="true"
                />
              ) : (
                <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span>{copied ? 'Copied to clipboard' : 'Copy Caption & Hashtags'}</span>
            </button>
          </div>

          {/* Reserved polite live region for instant feedback (zero layout shift) */}
          <div aria-live="polite" className="text-sm-scale min-h-[24px] text-[var(--semantic-verified)] font-medium">
            {liveAnnouncement}
          </div>

          {/* Actionable inline errors via shared StatusCallout */}
          {exportError && (
            <StatusCallout tone="alert" title="PNG export unavailable" role="alert" ariaLive="assertive">
              {exportError}
            </StatusCallout>
          )}

          {clipboardError && (
            <StatusCallout
              tone="caution"
              title="Manual copy fallback"
              role="alert"
              ariaLive="assertive"
            >
              {clipboardError}
            </StatusCallout>
          )}
        </ScrollReveal>
      </div>
    </SectionShell>
  );
}

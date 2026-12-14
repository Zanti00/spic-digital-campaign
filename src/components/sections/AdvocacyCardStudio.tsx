import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Copy, Download, Search } from 'lucide-react';
import { ADVOCACY_CARDS } from '../../data/advocacyCards';
import { useClipboard } from '../../hooks/useClipboard';
import type {
  AdvocacyCardFormat,
  AdvocacyCardLang,
  AdvocacyCardVariant,
} from '../../types/campaign';
import {
  buildCardFilename,
  CARD_VARIANT_THEMES,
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

const WAVEFORM_BARS = [24, 46, 30, 62, 40, 26, 54, 34, 22, 52, 70, 44, 68, 50, 74, 36, 58, 28];

function CardVisualMotif({
  variant,
  bandLabel,
  isVertical,
}: {
  variant: AdvocacyCardVariant;
  bandLabel: string;
  isVertical: boolean;
}) {
  if (variant === 'split-alert') {
    return (
      <div className="space-y-2.5">
        <div className="-mx-4 bg-[#B42318] px-4 py-1.5 text-white sm:-mx-6 sm:px-6">
          <p className="text-[11px] leading-tight font-bold">{bandLabel}</p>
        </div>
        <div
          aria-hidden="true"
          className={`flex items-center gap-1 rounded-md border border-[#D6DEE4] bg-white px-3 ${
            isVertical ? 'h-12' : 'h-10'
          }`}
        >
          {WAVEFORM_BARS.map((pct, index) => (
            <span
              key={index}
              className="flex-1 rounded-xs"
              style={{
                height: `${pct}%`,
                backgroundColor: index >= 10 ? '#B42318' : '#4A5662',
              }}
            />
          ))}
        </div>
      </div>
    );
  }

  if (variant === 'clinical-registry') {
    return (
      <div
        aria-hidden="true"
        className="mt-2.5 flex items-center justify-between gap-2 rounded-md border border-[#15693B] bg-white px-3 py-2"
      >
        <div className="flex min-w-0 items-center gap-2">
          <Search className="h-3.5 w-3.5 shrink-0 text-[#15693B]" />
          <span className="truncate text-[11px] font-semibold text-[#11181C]">
            {FDA_PORTAL_HOST}
          </span>
        </div>
        <span className="shrink-0 text-[10px] font-bold text-[#15693B]">CPR / LTO</span>
      </div>
    );
  }

  return null;
}

function LikenessLockEmblem() {
  return (
    <div
      aria-hidden="true"
      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-[#273442] bg-[#1C2530] sm:h-16 sm:w-16"
    >
      <svg viewBox="0 0 48 48" fill="none" className="h-10 w-10">
        <circle cx="24" cy="24" r="17" stroke="#38A3B5" strokeWidth="2.5" />
        {[12, 22, 30, 18, 26, 14].map((h, idx) => (
          <rect
            key={idx}
            x={13 + idx * 4.2}
            y={24 - h / 2}
            width="2.6"
            height={h}
            rx="1.3"
            fill={idx % 2 === 0 ? '#F5B041' : '#38A3B5'}
          />
        ))}
      </svg>
    </div>
  );
}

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
  const theme = CARD_VARIANT_THEMES[selectedCard.layoutVariant];
  const dimensions = getCardDimensions(format);
  const formattedCaption = formatShareCaption(selectedCard, lang);
  const isVertical = format === 'tiktok-9x16';
  const isStepBlocks = selectedCard.layoutVariant === 'step-blocks';
  const isDarkCivic = selectedCard.layoutVariant === 'dark-civic';
  const isSplitAlert = selectedCard.layoutVariant === 'split-alert';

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
        {/* Left column: Distinct Canva-inspired editorial card preview */}
        <ScrollReveal variant="left" delayMs={40} className="flex flex-col items-center lg:col-span-5">
          <div
            className={`flex w-full flex-col overflow-hidden rounded-lg border shadow-xs ${
              isDarkCivic ? 'border-[#273442]' : 'border-[var(--border-hairline)]'
            } ${
              isVertical
                ? 'aspect-[9/16] max-w-[296px] sm:max-w-[310px]'
                : 'aspect-[4/5] max-w-[400px]'
            }`}
            style={{ backgroundColor: theme.canvasBg, color: theme.bodyText }}
            aria-label={`Live preview of ${selectedCard.label} card in ${
              isVertical ? 'TikTok 9:16' : 'Facebook 4:5'
            } format (${lang === 'en' ? 'English' : 'Taglish'})`}
          >
            {/* Top accent bar */}
            <div
              className={isVertical ? 'h-2 w-full shrink-0' : 'h-1.5 w-full shrink-0'}
              style={{ backgroundColor: theme.topBarColor }}
              aria-hidden="true"
            />

            {/* Header block with distinct surface per card variant */}
            <div
              className={`shrink-0 ${
                isVertical ? 'px-4 pt-3.5 pb-3.5 sm:px-5 sm:pt-4' : 'px-4 pt-3 pb-3 sm:px-6 sm:pt-4'
              }`}
              style={{ backgroundColor: theme.headerBg }}
            >
              <div className="flex items-baseline justify-between gap-2">
                <div className="min-w-0">
                  <p
                    className="text-[13.5px] leading-tight font-bold tracking-[-0.02em] sm:text-[14.5px]"
                    style={{ color: theme.headerText }}
                  >
                    SuriAI
                  </p>
                  <p
                    className="text-[10.5px] leading-tight font-medium"
                    style={{ color: theme.headerMuted }}
                  >
                    Verify Before You Share
                  </p>
                </div>
                <p
                  className="max-w-[56%] text-right text-[10.5px] leading-tight font-bold"
                  style={{ color: theme.headerTopic }}
                >
                  {selectedCard.label}
                </p>
              </div>

              <div className={`mt-2.5 ${isDarkCivic ? 'flex items-start justify-between gap-3' : ''}`}>
                <h3
                  className={`font-display font-normal tracking-[-0.02em] ${
                    isVertical
                      ? 'text-[20px] leading-[1.1] sm:text-[22px]'
                      : 'text-[20px] leading-[1.08] sm:text-[23px]'
                  }`}
                  style={{ color: theme.headerText }}
                >
                  {localized.headline}
                </h3>
                {isDarkCivic && <LikenessLockEmblem />}
              </div>

              {selectedCard.layoutVariant === 'clinical-registry' && (
                <CardVisualMotif
                  variant={selectedCard.layoutVariant}
                  bandLabel={localized.bandLabel}
                  isVertical={isVertical}
                />
              )}
            </div>

            {/* Body + CTA + Footer */}
            <div
              className={`flex flex-1 flex-col justify-between ${
                isVertical ? 'px-4 pb-3.5 sm:px-5 sm:pb-4' : 'px-4 pb-3 sm:px-6 sm:pb-3.5'
              } ${isSplitAlert ? 'pt-0' : 'pt-3'}`}
              style={{ backgroundColor: theme.bodyBg }}
            >
              <div>
                {isSplitAlert && (
                  <CardVisualMotif
                    variant={selectedCard.layoutVariant}
                    bandLabel={localized.bandLabel}
                    isVertical={isVertical}
                  />
                )}

                {isDarkCivic && (
                  <div
                    className="mb-2.5 h-1 w-10"
                    style={{ backgroundColor: '#F5B041' }}
                    aria-hidden="true"
                  />
                )}

                <ul
                  className={`${isSplitAlert ? 'mt-2.5' : ''} ${
                    isStepBlocks
                      ? isVertical
                        ? 'space-y-2'
                        : 'space-y-1.5'
                      : isVertical
                        ? 'space-y-2'
                        : 'space-y-1.5'
                  }`}
                >
                  {localized.points.map((rawPoint, index) => {
                    const parsed = parsePointMarker(rawPoint);

                    if (isStepBlocks) {
                      return (
                        <li
                          key={rawPoint}
                          className="flex items-start gap-2.5 rounded-md px-2.5 py-2"
                          style={{ backgroundColor: theme.rowSurfaceBg ?? '#FFFFFF' }}
                        >
                          <span
                            className="tabular-nums flex h-5 w-5 shrink-0 items-center justify-center rounded text-[11px] font-bold"
                            style={{
                              backgroundColor: theme.markerBg,
                              color: theme.markerText,
                            }}
                          >
                            {parsed.stepNumber ?? index + 1}
                          </span>
                          <span
                            className="text-[11.5px] leading-[1.32] font-medium sm:text-[12px]"
                            style={{ color: theme.bodyText }}
                          >
                            {parsed.text}
                          </span>
                        </li>
                      );
                    }

                    return (
                      <li
                        key={rawPoint}
                        className="flex items-start gap-2.5 pt-1.5 first:pt-0"
                        style={
                          index > 0
                            ? { borderTop: `1px solid ${theme.dividerColor}` }
                            : undefined
                        }
                      >
                        <span
                          className="mt-1.5 h-2 w-2 shrink-0 rounded-[2px]"
                          style={{ backgroundColor: theme.markerBg }}
                          aria-hidden="true"
                        />
                        <span
                          className="text-[11.5px] leading-[1.32] font-medium sm:text-[12px]"
                          style={{ color: theme.bodyText }}
                        >
                          {parsed.text}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* CTA callout + attribution footer */}
              <div className="mt-2.5 space-y-2">
                <div
                  className="rounded-md px-3 py-2"
                  style={{
                    backgroundColor: theme.ctaBg,
                    borderLeft: theme.ctaStripe ? `4px solid ${theme.ctaStripe}` : undefined,
                  }}
                >
                  <p
                    className="text-[11px] leading-[1.3] font-bold sm:text-[11.5px]"
                    style={{ color: theme.ctaText }}
                  >
                    {localized.callToAction}
                  </p>
                </div>

                <div
                  className="-mx-4 px-4 pt-2 pb-0.5 sm:-mx-6 sm:px-6"
                  style={{
                    backgroundColor: theme.footerBg,
                    borderTop: `1px solid ${theme.dividerColor}`,
                  }}
                >
                  <p
                    className="text-[10px] leading-[1.3] font-medium"
                    style={{ color: theme.footerText }}
                  >
                    {localized.footerSource}
                  </p>
                  <p
                    className="mt-0.5 text-[10.5px] leading-tight font-bold"
                    style={{ color: theme.footerLink }}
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
          <div
            aria-live="polite"
            className="text-sm-scale min-h-[24px] font-medium text-[var(--semantic-verified)]"
          >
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

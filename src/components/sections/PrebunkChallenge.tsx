import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, Check, RotateCcw, X } from 'lucide-react';
import { PREBUNK_SCENARIOS } from '../../data/prebunkScenarios';
import type { SchematicVariant } from '../../types/campaign';
import {
  calculatePrebunkSummary,
  isScenarioOptionCorrect,
} from '../../utils/prebunkScoring';
import { ExternalCitationLink } from '../ui/ExternalCitationLink';
import { ScrollReveal } from '../ui/ScrollReveal';
import { SectionShell } from '../ui/SectionShell';
import { StatusCallout } from '../ui/StatusCallout';

const SCHEMATIC_DESCRIPTIONS: Record<SchematicVariant, string> = {
  'voice-splice':
    'Schematic showing two separate source recordings spliced into an identical synthetic voiceover track.',
  'authority-hijack':
    'Schematic showing a gospel reflection audio track altered into a mismatched medical claim.',
  'redirect-funnel':
    'Schematic showing lip-sync timing drift paired with an ad link redirecting to an unrelated course page.',
  'verified-advisory':
    'Schematic showing an authentic FDA advisory verified against an official Philippine government registry.',
};

function ScenarioSchematic({ variant }: { variant: SchematicVariant }) {
  return (
    <figure className="m-0 rounded-lg bg-[var(--bg-tint)] px-4 py-4 sm:px-6">
      <div className="flex h-[156px] w-full items-center justify-center sm:h-[172px]">
        {variant === 'voice-splice' && (
          <svg
            viewBox="0 0 600 156"
            fill="none"
            className="h-full w-full max-w-[600px]"
            role="img"
            aria-label={SCHEMATIC_DESCRIPTIONS[variant]}
          >
            {/* Source track A */}
            <rect
              x="12"
              y="18"
              width="176"
              height="44"
              rx="6"
              fill="var(--bg-surface)"
              stroke="var(--border-hairline)"
              strokeWidth="1.25"
            />
            <text
              x="26"
              y="44"
              fill="var(--text-primary)"
              fontSize="13"
              fontWeight="600"
              fontFamily="var(--font-sans)"
            >
              Clip A: Stage interview
            </text>

            {/* Source track B */}
            <rect
              x="12"
              y="92"
              width="176"
              height="44"
              rx="6"
              fill="var(--bg-surface)"
              stroke="var(--border-hairline)"
              strokeWidth="1.25"
            />
            <text
              x="26"
              y="118"
              fill="var(--text-primary)"
              fontSize="13"
              fontWeight="600"
              fontFamily="var(--font-sans)"
            >
              Clip B: Lifestyle vlog
            </text>

            {/* Connecting paths into splice */}
            <path
              d="M188 40 L252 40 L276 78"
              stroke="var(--border-hairline)"
              strokeWidth="1.5"
            />
            <path
              d="M188 114 L252 114 L276 78"
              stroke="var(--border-hairline)"
              strokeWidth="1.5"
            />

            {/* Splice alert node */}
            <circle
              cx="286"
              cy="78"
              r="18"
              fill="var(--semantic-alert-bg)"
              stroke="var(--semantic-alert)"
              strokeWidth="1.75"
            />
            <path
              d="M279 71 L293 85 M293 71 L279 85"
              stroke="var(--semantic-alert)"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Identical synthetic voice track output */}
            <path
              d="M304 78 L334 78"
              stroke="var(--semantic-alert)"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            <rect
              x="334"
              y="32"
              width="254"
              height="92"
              rx="6"
              fill="var(--bg-surface)"
              stroke="var(--semantic-alert)"
              strokeWidth="1.5"
            />
            <text
              x="350"
              y="56"
              fill="var(--semantic-alert)"
              fontSize="13"
              fontWeight="600"
              fontFamily="var(--font-sans)"
            >
              Identical cloned voiceover script
            </text>
            <path
              d="M350 92 L368 92 L378 72 L390 108 L402 68 L414 112 L426 80 L438 100 L450 74 L462 106 L474 70 L486 110 L498 82 L510 102 L522 76 L534 104 L548 92 L572 92"
              stroke="var(--semantic-alert)"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}

        {variant === 'authority-hijack' && (
          <svg
            viewBox="0 0 600 156"
            fill="none"
            className="h-full w-full max-w-[600px]"
            role="img"
            aria-label={SCHEMATIC_DESCRIPTIONS[variant]}
          >
            {/* Original institutional recording */}
            <rect
              x="12"
              y="26"
              width="202"
              height="104"
              rx="6"
              fill="var(--bg-surface)"
              stroke="var(--border-hairline)"
              strokeWidth="1.25"
            />
            <text
              x="28"
              y="52"
              fill="var(--text-primary)"
              fontSize="13"
              fontWeight="600"
              fontFamily="var(--font-sans)"
            >
              Original video recording
            </text>
            <text
              x="28"
              y="74"
              fill="var(--text-muted)"
              fontSize="13"
              fontFamily="var(--font-sans)"
            >
              Gospel reflection clip
            </text>
            <path
              d="M28 106 C50 94 64 118 86 106 C108 94 122 118 144 106 C166 94 180 112 196 106"
              stroke="var(--accent-primary)"
              strokeWidth="1.75"
              strokeLinecap="round"
            />

            {/* Hijack arrow */}
            <path
              d="M214 78 L272 78"
              stroke="var(--semantic-alert)"
              strokeWidth="1.75"
              strokeDasharray="4 4"
            />
            <polygon points="278,78 268,72 268,84" fill="var(--semantic-alert)" />

            {/* Altered track comparison */}
            <rect
              x="284"
              y="26"
              width="304"
              height="104"
              rx="6"
              fill="var(--bg-surface)"
              stroke="var(--semantic-alert)"
              strokeWidth="1.5"
            />
            <text
              x="300"
              y="52"
              fill="var(--semantic-alert)"
              fontSize="13"
              fontWeight="600"
              fontFamily="var(--font-sans)"
            >
              Altered track on unofficial page
            </text>

            {/* Video lip track */}
            <text
              x="300"
              y="82"
              fill="var(--text-muted)"
              fontSize="13"
              fontFamily="var(--font-sans)"
            >
              Mouth motion
            </text>
            <rect x="404" y="72" width="42" height="10" rx="2" fill="var(--border-hairline)" />
            <rect x="456" y="72" width="52" height="10" rx="2" fill="var(--border-hairline)" />
            <rect x="518" y="72" width="52" height="10" rx="2" fill="var(--border-hairline)" />

            {/* Shifted synthetic speech track */}
            <text
              x="300"
              y="108"
              fill="var(--semantic-alert)"
              fontSize="13"
              fontFamily="var(--font-sans)"
            >
              Altered audio
            </text>
            <rect x="422" y="98" width="46" height="10" rx="2" fill="var(--semantic-alert)" opacity="0.82" />
            <rect x="478" y="98" width="48" height="10" rx="2" fill="var(--semantic-alert)" opacity="0.82" />
            <rect x="536" y="98" width="36" height="10" rx="2" fill="var(--semantic-alert)" opacity="0.82" />
          </svg>
        )}

        {variant === 'redirect-funnel' && (
          <svg
            viewBox="0 0 600 156"
            fill="none"
            className="h-full w-full max-w-[600px]"
            role="img"
            aria-label={SCHEMATIC_DESCRIPTIONS[variant]}
          >
            {/* Step 1: Social video ad */}
            <rect
              x="12"
              y="34"
              width="156"
              height="88"
              rx="6"
              fill="var(--bg-surface)"
              stroke="var(--border-hairline)"
              strokeWidth="1.25"
            />
            <text
              x="26"
              y="62"
              fill="var(--text-primary)"
              fontSize="13"
              fontWeight="600"
              fontFamily="var(--font-sans)"
            >
              Social video ad
            </text>
            <text
              x="26"
              y="84"
              fill="var(--text-muted)"
              fontSize="13"
              fontFamily="var(--font-sans)"
            >
              Lip-sync drift
            </text>
            <line x1="26" y1="102" x2="148" y2="102" stroke="var(--semantic-alert)" strokeWidth="2" strokeDasharray="8 6" />

            {/* Arrow 1 */}
            <path d="M168 78 L210 78" stroke="var(--text-muted)" strokeWidth="1.5" />
            <polygon points="216,78 206,72 206,84" fill="var(--text-muted)" />

            {/* Step 2: Urgency funnel */}
            <rect
              x="218"
              y="34"
              width="152"
              height="88"
              rx="6"
              fill="var(--bg-surface)"
              stroke="var(--semantic-caution)"
              strokeWidth="1.5"
            />
            <text
              x="232"
              y="62"
              fill="var(--semantic-caution)"
              fontSize="13"
              fontWeight="600"
              fontFamily="var(--font-sans)"
            >
              Urgency hook
            </text>
            <text
              x="232"
              y="84"
              fill="var(--text-muted)"
              fontSize="13"
              fontFamily="var(--font-sans)"
            >
              Act now pressure
            </text>
            <text
              x="232"
              y="104"
              fill="var(--text-muted)"
              fontSize="13"
              fontFamily="var(--font-sans)"
            >
              No clinical citation
            </text>

            {/* Arrow 2 */}
            <path d="M370 78 L412 78" stroke="var(--semantic-alert)" strokeWidth="1.5" strokeDasharray="4 3" />
            <polygon points="418,78 408,72 408,84" fill="var(--semantic-alert)" />

            {/* Step 3: Unrelated destination */}
            <rect
              x="420"
              y="34"
              width="168"
              height="88"
              rx="6"
              fill="var(--bg-surface)"
              stroke="var(--semantic-alert)"
              strokeWidth="1.5"
            />
            <text
              x="434"
              y="62"
              fill="var(--semantic-alert)"
              fontSize="13"
              fontWeight="600"
              fontFamily="var(--font-sans)"
            >
              Off-topic landing
            </text>
            <text
              x="434"
              y="84"
              fill="var(--text-muted)"
              fontSize="13"
              fontFamily="var(--font-sans)"
            >
              Unrelated courses
            </text>
            <text
              x="434"
              y="104"
              fill="var(--semantic-alert)"
              fontSize="13"
              fontWeight="600"
              fontFamily="var(--font-sans)"
            >
              Missing FDA CPR
            </text>
          </svg>
        )}

        {variant === 'verified-advisory' && (
          <svg
            viewBox="0 0 600 156"
            fill="none"
            className="h-full w-full max-w-[600px]"
            role="img"
            aria-label={SCHEMATIC_DESCRIPTIONS[variant]}
          >
            {/* Official notice card */}
            <rect
              x="12"
              y="28"
              width="234"
              height="100"
              rx="6"
              fill="var(--bg-surface)"
              stroke="var(--border-hairline)"
              strokeWidth="1.25"
            />
            <text
              x="28"
              y="56"
              fill="var(--text-primary)"
              fontSize="13"
              fontWeight="600"
              fontFamily="var(--font-sans)"
            >
              FDA Advisory No. 2024-1491
            </text>
            <text
              x="28"
              y="80"
              fill="var(--text-muted)"
              fontSize="13"
              fontFamily="var(--font-sans)"
            >
              Cites Republic Act No. 9711
            </text>
            <text
              x="28"
              y="104"
              fill="var(--text-muted)"
              fontSize="13"
              fontFamily="var(--font-sans)"
            >
              Zero miracle-cure sales pitch
            </text>

            {/* Verification line */}
            <path d="M246 78 L334 78" stroke="var(--semantic-verified)" strokeWidth="2" />
            <circle
              cx="290"
              cy="78"
              r="16"
              fill="var(--semantic-verified-bg)"
              stroke="var(--semantic-verified)"
              strokeWidth="1.75"
            />
            <path
              d="M283 78 L288 83 L298 73"
              stroke="var(--semantic-verified)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Official registry card */}
            <rect
              x="334"
              y="28"
              width="254"
              height="100"
              rx="6"
              fill="var(--bg-surface)"
              stroke="var(--semantic-verified)"
              strokeWidth="1.5"
            />
            <text
              x="350"
              y="56"
              fill="var(--semantic-verified)"
              fontSize="13"
              fontWeight="600"
              fontFamily="var(--font-sans)"
            >
              verification.fda.gov.ph
            </text>
            <text
              x="350"
              y="80"
              fill="var(--text-primary)"
              fontSize="13"
              fontFamily="var(--font-sans)"
            >
              Official .gov.ph public registry
            </text>
            <text
              x="350"
              y="104"
              fill="var(--text-muted)"
              fontSize="13"
              fontFamily="var(--font-sans)"
            >
              Independently confirmable CPR
            </text>
          </svg>
        )}
      </div>
    </figure>
  );
}

// Interactive F1 Prebunking Challenge operationalizing psychological inoculation cues.
export function PrebunkChallenge() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showSummary, setShowSummary] = useState(false);
  const [checkmarkDrawn, setCheckmarkDrawn] = useState(false);
  const stageHeadingRef = useRef<HTMLHeadingElement | null>(null);

  const scenarios = PREBUNK_SCENARIOS;
  const totalCount = scenarios.length;
  const activeScenario = scenarios[currentIndex] ?? scenarios[0];

  const summary = useMemo(
    () => calculatePrebunkSummary(scenarios, answers),
    [scenarios, answers],
  );

  // Trigger crisp 180ms stroke-dashoffset draw when entering completion summary (instant under reduced motion).
  useEffect(() => {
    if (!showSummary) {
      setCheckmarkDrawn(false);
      return;
    }

    const frameId = window.requestAnimationFrame(() => {
      setCheckmarkDrawn(true);
    });
    return () => window.cancelAnimationFrame(frameId);
  }, [showSummary]);

  if (!activeScenario) return null;

  const selectedOptionId = answers[activeScenario.id];
  const isAnswered = Boolean(selectedOptionId);
  const selectedIsCorrect = isScenarioOptionCorrect(activeScenario, selectedOptionId);
  const isLastScenario = currentIndex === totalCount - 1;

  // Goal-gradient progress starts visibly underway on scenario 1 and reaches 100% on summary.
  const progressFraction = showSummary
    ? 1
    : Math.min(1, (currentIndex + (isAnswered ? 1 : 0.2)) / totalCount);

  const handleSelectOption = (optionId: string) => {
    // Score increments strictly once per scenario on initial selection until reset.
    if (answers[activeScenario.id]) return;
    setAnswers((prev) => ({
      ...prev,
      [activeScenario.id]: optionId,
    }));
  };

  const handleAdvance = () => {
    if (isLastScenario) {
      setShowSummary(true);
    } else {
      setCurrentIndex((prev) => prev + 1);
    }
    window.requestAnimationFrame(() => {
      stageHeadingRef.current?.focus();
    });
  };

  const handleRetake = () => {
    setAnswers({});
    setCurrentIndex(0);
    setShowSummary(false);
    window.requestAnimationFrame(() => {
      stageHeadingRef.current?.focus();
    });
  };

  return (
    <SectionShell
      id="challenge"
      title="Spot the manipulation before it convinces you"
      subtitle="Walk through four scenarios modeled on documented Philippine health deepfake cases and one verified advisory control. No unauthorized faces or fake video clips are shown."
    >
      <ScrollReveal variant="up" delayMs={50}>
        <div className="mx-auto max-w-3xl rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
        {/* Progress bar & tabular-nums counter */}
        <div className="border-b border-[var(--border-hairline)] px-5 py-4 sm:px-7">
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm-scale">
            <span className="tabular-nums font-semibold text-[var(--text-primary)]">
              {showSummary
                ? `Completed ${totalCount} of ${totalCount} scenarios`
                : `Scenario ${currentIndex + 1} of ${totalCount}`}
            </span>
            <span className="tabular-nums text-[var(--text-muted)]">
              {summary.answeredCount > 0
                ? `${summary.correctCount} of ${summary.answeredCount} spotted`
                : '0 answered'}
            </span>
          </div>
          <div
            role="progressbar"
            aria-label="Prebunking challenge progress"
            aria-valuemin={0}
            aria-valuemax={totalCount}
            aria-valuenow={summary.answeredCount}
            className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-tint)]"
          >
            <div
              className="h-full w-full origin-left bg-[var(--accent-primary)] transition-[transform] duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ transform: `scaleX(${progressFraction})` }}
            />
          </div>
        </div>

        {!showSummary ? (
          <div className="space-y-6 px-5 py-6 sm:px-7 sm:py-7">
            {/* Schematic evidence diagram with reserved fixed height for zero CLS */}
            <ScenarioSchematic variant={activeScenario.schematicVariant} />

            {/* Scenario heading & claim details */}
            <div className="space-y-4">
              <h3
                ref={stageHeadingRef}
                tabIndex={-1}
                className="text-body-scale font-semibold text-[var(--text-primary)] outline-none"
              >
                {activeScenario.title}
              </h3>

              <blockquote className="m-0 border-l-2 border-[var(--accent-primary)] pl-4 text-body-scale text-[var(--text-primary)]">
                {activeScenario.claimQuote}
              </blockquote>

              <dl className="grid grid-cols-1 gap-3 rounded-lg bg-[var(--bg-tint)] px-4 py-3.5 sm:grid-cols-2 sm:gap-5">
                <div>
                  <dt className="text-sm-scale font-medium text-[var(--text-muted)]">
                    Observed context
                  </dt>
                  <dd className="text-sm-scale mt-1 text-[var(--text-primary)]">
                    {activeScenario.sourceContext}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm-scale font-medium text-[var(--text-muted)]">
                    Destination preview
                  </dt>
                  <dd className="text-sm-scale mt-1 break-words font-medium text-[var(--text-primary)]">
                    {activeScenario.destinationPreview}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Choice controls */}
            <div className="space-y-3 border-t border-[var(--border-hairline)] pt-5">
              <p
                id={`scenario-prompt-${activeScenario.id}`}
                className="text-sm-scale font-semibold text-[var(--text-primary)]"
              >
                Select the assessment that best fits the evidence above:
              </p>

              <div
                role="group"
                aria-labelledby={`scenario-prompt-${activeScenario.id}`}
                className="space-y-2.5"
              >
                {activeScenario.options.map((option) => {
                  const isSelected = selectedOptionId === option.id;
                  const showAsCorrect = isAnswered && option.isCorrect;
                  const showAsWrong = isAnswered && isSelected && !option.isCorrect;

                  let stateClasses =
                    'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:bg-[var(--bg-tint)]';
                  if (showAsCorrect) {
                    stateClasses =
                      'border-[var(--semantic-verified)] bg-[var(--semantic-verified-bg)] text-[var(--text-primary)]';
                  } else if (showAsWrong) {
                    stateClasses =
                      'border-[var(--semantic-alert)] bg-[var(--semantic-alert-bg)] text-[var(--text-primary)]';
                  } else if (isAnswered) {
                    stateClasses =
                      'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-muted)] opacity-70';
                  }

                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={isSelected}
                      disabled={isAnswered}
                      onClick={() => handleSelectOption(option.id)}
                      className={`transition-interactive flex min-h-[48px] w-full items-start gap-3 rounded-lg border px-4 py-3 text-left text-body-scale ${
                        isAnswered ? 'cursor-default' : 'cursor-pointer active:scale-[0.99]'
                      } ${stateClasses}`}
                    >
                      <span
                        aria-hidden="true"
                        className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                          showAsCorrect
                            ? 'border-[var(--semantic-verified)] bg-[var(--semantic-verified)] text-[var(--text-on-accent)]'
                            : showAsWrong
                              ? 'border-[var(--semantic-alert)] bg-[var(--semantic-alert)] text-[var(--text-on-accent)]'
                              : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]'
                        }`}
                      >
                        {showAsCorrect && <Check className="h-3.5 w-3.5" strokeWidth={2.5} />}
                        {showAsWrong && <X className="h-3.5 w-3.5" strokeWidth={2.5} />}
                      </span>
                      <span className="min-w-0 flex-1">{option.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Inline educational feedback region with reserved min-height to prevent layout shift */}
            <div aria-live="polite" className="min-h-[120px]">
              {isAnswered ? (
                <div className="space-y-4">
                  <StatusCallout
                    tone={selectedIsCorrect ? 'verified' : 'alert'}
                    role="status"
                    title={
                      selectedIsCorrect
                        ? `Correct: ${activeScenario.cueType}`
                        : `Look closer: ${activeScenario.cueType}`
                    }
                  >
                    <p>{activeScenario.explanation}</p>
                    <div className="mt-2">
                      <ExternalCitationLink
                        href={activeScenario.citationUrl}
                        variant="inline"
                      >
                        {activeScenario.citationLabel}
                      </ExternalCitationLink>
                    </div>
                  </StatusCallout>

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={handleAdvance}
                      className="transition-interactive inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-md bg-[var(--accent-primary)] px-5 py-2.5 text-sm-scale font-semibold text-[var(--text-on-accent)] hover:bg-[var(--accent-primary-hover)] active:scale-[0.99]"
                    >
                      <span>
                        {isLastScenario ? 'View inoculation score' : 'Next scenario'}
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex min-h-[120px] items-center rounded-lg bg-[var(--bg-tint)] px-4 py-4">
                  <p className="text-sm-scale text-[var(--text-muted)]">
                    Choose an answer above to reveal the manipulation breakdown and verified
                    source citation.
                  </p>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Peak-end completion summary screen */
          <div className="space-y-6 px-5 py-7 sm:px-7 sm:py-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              <div
                aria-hidden="true"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full"
                style={{ backgroundColor: 'var(--semantic-verified-bg)' }}
              >
                <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7">
                  <path
                    d="M7 16.5 L13.2 22.5 L25 10.5"
                    stroke="var(--semantic-verified)"
                    strokeWidth="2.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray="32"
                    strokeDashoffset={checkmarkDrawn ? 0 : 32}
                    className="transition-[stroke-dashoffset] duration-[180ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                  />
                </svg>
              </div>

              <div className="space-y-2">
                <p className="tabular-nums text-heading-scale font-display text-[var(--text-primary)]">
                  {summary.correctCount} / {summary.totalCount} cues spotted (
                  {summary.accuracyPercent}%)
                </p>
                <h3
                  ref={stageHeadingRef}
                  tabIndex={-1}
                  className="text-body-scale font-semibold text-[var(--text-primary)] outline-none"
                >
                  {summary.takeawayTitle}
                </h3>
                <p className="text-body-scale max-w-[65ch] text-[var(--text-muted)]">
                  {summary.takeawayDescription}
                </p>
              </div>
            </div>

            {/* Scenario recap list separated by 1px hairlines (no nested card borders) */}
            <ul className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
              {scenarios.map((scenario) => {
                const spotted = isScenarioOptionCorrect(scenario, answers[scenario.id]);
                return (
                  <li
                    key={scenario.id}
                    className="flex items-start justify-between gap-4 py-3.5"
                  >
                    <div className="min-w-0">
                      <p className="text-body-scale font-medium text-[var(--text-primary)]">
                        {scenario.cueType}
                      </p>
                      <p className="text-sm-scale mt-0.5 text-[var(--text-muted)]">
                        {scenario.title}
                      </p>
                    </div>
                    <span
                      className="text-sm-scale shrink-0 font-semibold"
                      style={{
                        color: spotted
                          ? 'var(--semantic-verified)'
                          : 'var(--semantic-alert)',
                      }}
                    >
                      {spotted ? 'Spotted' : 'Review'}
                    </span>
                  </li>
                );
              })}
            </ul>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <a
                href="#verify"
                className="transition-interactive inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[var(--accent-primary)] px-5 py-2.5 text-sm-scale font-semibold text-[var(--text-on-accent)] hover:bg-[var(--accent-primary-hover)] active:scale-[0.99]"
              >
                <span>Continue to 3-Step Verification Toolkit</span>
                <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleRetake}
                className="transition-interactive inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-md px-3.5 py-2 text-sm-scale font-medium text-[var(--text-muted)] hover:bg-[var(--bg-tint)] hover:text-[var(--text-primary)] active:scale-[0.99]"
              >
                <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Retake challenge</span>
              </button>
            </div>
          </div>
        )}
        </div>
      </ScrollReveal>
    </SectionShell>
  );
}

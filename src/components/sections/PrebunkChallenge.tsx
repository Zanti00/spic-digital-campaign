import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, Check, RotateCcw, X } from 'lucide-react';
import { PREBUNK_SCENARIOS } from '../../data/prebunkScenarios';
import {
  calculatePrebunkSummary,
  isScenarioOptionCorrect,
} from '../../utils/prebunkScoring';
import { ExternalCitationLink } from '../ui/ExternalCitationLink';
import { ScrollReveal } from '../ui/ScrollReveal';
import { SectionShell } from '../ui/SectionShell';
import { StatusCallout } from '../ui/StatusCallout';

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
                href="#share"
                className="transition-interactive inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[var(--accent-primary)] px-5 py-2.5 text-sm-scale font-semibold text-[var(--text-on-accent)] hover:bg-[var(--accent-primary-hover)] active:scale-[0.99]"
              >
                <span>Continue to Share Cards</span>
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

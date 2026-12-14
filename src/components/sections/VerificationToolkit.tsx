import { useEffect, useState } from 'react';
import { Check, ChevronDown, RotateCcw } from 'lucide-react';
import { VERIFICATION_STEPS } from '../../data/verificationSteps';
import { ExternalCitationLink } from '../ui/ExternalCitationLink';
import { ScrollReveal } from '../ui/ScrollReveal';
import { SectionShell } from '../ui/SectionShell';
import { StatusCallout } from '../ui/StatusCallout';

const CHECKLIST_STORAGE_KEY = 'suriai-verification-checklist-v1';
const VALID_STEP_IDS = new Set(VERIFICATION_STEPS.map((step) => step.id));

function readStoredChecklist(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CHECKLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is string => typeof item === 'string' && VALID_STEP_IDS.has(item),
    );
  } catch {
    return [];
  }
}

function writeStoredChecklist(stepIds: string[]): void {
  if (typeof window === 'undefined') return;
  try {
    if (stepIds.length === 0) {
      window.localStorage.removeItem(CHECKLIST_STORAGE_KEY);
    } else {
      window.localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(stepIds));
    }
  } catch {
    // Ignore storage quota or private-mode restrictions safely.
  }
}

// Asymmetric F2 3-Step Verification Toolkit with non-PII checklist persistence and FDA portal launch.
export function VerificationToolkit() {
  const [completedIds, setCompletedIds] = useState<string[]>(readStoredChecklist);
  // Keep Step 2 open initially so FDA Click, Check, and Confirm plus Advisory No. 2024-1491 are visible on arrival.
  const [expandedIds, setExpandedIds] = useState<string[]>(['fda-click-check-confirm']);
  const [checkmarkDrawn, setCheckmarkDrawn] = useState(false);

  const totalSteps = VERIFICATION_STEPS.length;
  const completedCount = completedIds.length;
  const isAllComplete = completedCount === totalSteps;
  const completionPercent = Math.round((completedCount / totalSteps) * 100);

  useEffect(() => {
    writeStoredChecklist(completedIds);
  }, [completedIds]);

  useEffect(() => {
    if (!isAllComplete) {
      setCheckmarkDrawn(false);
      return;
    }

    const frameId = window.requestAnimationFrame(() => {
      setCheckmarkDrawn(true);
    });
    return () => window.cancelAnimationFrame(frameId);
  }, [isAllComplete]);

  const toggleStepDone = (stepId: string) => {
    setCompletedIds((prev) =>
      prev.includes(stepId) ? prev.filter((id) => id !== stepId) : [...prev, stepId],
    );
  };

  const toggleStepExpanded = (stepId: string) => {
    setExpandedIds((prev) =>
      prev.includes(stepId) ? prev.filter((id) => id !== stepId) : [...prev, stepId],
    );
  };

  const handleReset = () => {
    setCompletedIds([]);
  };

  return (
    <SectionShell
      id="verify"
      title="Verify health claims in three steps"
      subtitle="Before trusting or sharing any diabetes remedy clip, run through this three-step habit grounded in Philippine FDA verification and fact-checking standards."
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Sticky left summary rail */}
        <aside className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 lg:sticky lg:top-24 lg:col-span-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="tabular-nums text-heading-scale font-display text-[var(--text-primary)]">
                {completedCount} / {totalSteps}
              </p>
              <p className="text-sm-scale text-[var(--text-muted)]">
                Verification steps checked
              </p>
            </div>

            <div
              aria-hidden="true"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-[background-color] duration-[200ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                backgroundColor: isAllComplete
                  ? 'var(--semantic-verified-bg)'
                  : 'var(--bg-tint)',
              }}
            >
              {isAllComplete ? (
                <svg viewBox="0 0 28 28" fill="none" className="h-6 w-6">
                  <path
                    d="M6 14.5 L11.5 20 L22 9.5"
                    stroke="var(--semantic-verified)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray="28"
                    strokeDashoffset={checkmarkDrawn ? 0 : 28}
                    className="transition-[stroke-dashoffset] duration-[180ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                  />
                </svg>
              ) : (
                <span className="tabular-nums text-sm-scale font-semibold text-[var(--text-muted)]">
                  {completionPercent}%
                </span>
              )}
            </div>
          </div>

          <div
            role="progressbar"
            aria-label="3-Step Verification Toolkit progress"
            aria-valuemin={0}
            aria-valuemax={totalSteps}
            aria-valuenow={completedCount}
            className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[var(--bg-tint)]"
          >
            <div
              className="h-full w-full origin-left transition-[transform,background-color] duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                transform: `scaleX(${completedCount / totalSteps})`,
                backgroundColor: isAllComplete
                  ? 'var(--semantic-verified)'
                  : 'var(--accent-primary)',
              }}
            />
          </div>

          <div aria-live="polite" className="mt-4 min-h-[44px]">
            <p
              className="text-sm-scale"
              style={{
                color: isAllComplete
                  ? 'var(--semantic-verified)'
                  : 'var(--text-muted)',
              }}
            >
              {isAllComplete
                ? 'All three verification steps completed. You are ready to check products directly on official registries.'
                : 'Mark each step as you review the checks on the right. Progress stays only in your browser.'}
            </p>
          </div>

          <div className="mt-5 border-t border-[var(--border-hairline)] pt-5">
            <ExternalCitationLink
              href="https://verification.fda.gov.ph/"
              variant="primary"
              className="w-full"
            >
              Open FDA Verification Portal
            </ExternalCitationLink>
            <p className="text-sm-scale mt-3 text-[var(--text-muted)]">
              SuriAI does not provide medical advice. Always consult a licensed physician
              before changing diabetes medication.
            </p>
          </div>

          {completedCount >= 1 && (
            <div className="mt-4 border-t border-[var(--border-hairline)] pt-3">
              <button
                type="button"
                onClick={handleReset}
                className="transition-interactive inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-sm-scale font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] active:scale-[0.99]"
              >
                <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Reset checklist</span>
              </button>
            </div>
          )}
        </aside>

        {/* Right column: 3 numbered interactive checklist rows */}
        <ol className="m-0 list-none space-y-4 p-0 lg:col-span-8">
          {VERIFICATION_STEPS.map((step, index) => {
            const isDone = completedIds.includes(step.id);
            const isExpanded = expandedIds.includes(step.id);
            const panelId = `verification-guidance-${step.id}`;

            return (
              <li key={step.id}>
                <ScrollReveal
                  variant="up"
                  delayMs={index * 50}
                  className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
                >
                <div className="p-5 sm:p-6">
                  <div className="flex items-start gap-4">
                    <span
                      aria-hidden="true"
                      className={`transition-interactive flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border text-sm-scale font-semibold ${
                        isDone
                          ? 'border-[var(--semantic-verified)] bg-[var(--semantic-verified)] text-[var(--text-on-accent)]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-tint)] text-[var(--text-primary)]'
                      }`}
                    >
                      {isDone ? (
                        <Check className="h-5 w-5" strokeWidth={2.5} />
                      ) : (
                        <span className="tabular-nums">{step.stepNumber}</span>
                      )}
                    </span>

                    <div className="min-w-0 flex-1">
                      <h3 className="text-body-scale font-semibold text-[var(--text-primary)]">
                        {step.title}
                      </h3>
                      <p className="text-body-scale mt-1.5 max-w-[65ch] text-[var(--text-muted)]">
                        {step.summary}
                      </p>

                      {/* Action row: single canonical checkbox toggle + expandable guidance toggle */}
                      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-[var(--border-hairline)] pt-3">
                        <button
                          type="button"
                          role="checkbox"
                          aria-checked={isDone}
                          onClick={() => toggleStepDone(step.id)}
                          className="transition-interactive inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 text-left text-sm-scale font-medium text-[var(--text-primary)] hover:text-[var(--accent-primary)] active:scale-[0.99]"
                        >
                          <span
                            aria-hidden="true"
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                              isDone
                                ? 'border-[var(--semantic-verified)] bg-[var(--semantic-verified)] text-[var(--text-on-accent)]'
                                : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]'
                            }`}
                          >
                            {isDone && <Check className="h-3.5 w-3.5" strokeWidth={2.5} />}
                          </span>
                          <span>
                            {isDone ? `Step ${step.stepNumber} completed` : step.checklistLabel}
                          </span>
                        </button>

                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          aria-controls={panelId}
                          onClick={() => toggleStepExpanded(step.id)}
                          className="transition-interactive inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 text-sm-scale font-semibold text-[var(--accent-primary)] hover:text-[var(--accent-primary-hover)] active:scale-[0.99]"
                        >
                          <span>
                            {isExpanded ? 'Hide what to look for' : 'What to look for'}
                          </span>
                          <ChevronDown
                            aria-hidden="true"
                            className={`h-4 w-4 shrink-0 transition-[transform] duration-[180ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                              isExpanded ? 'rotate-180' : 'rotate-0'
                            }`}
                          />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Expandable guidance panel (surface tint, zero nested card borders) */}
                  {isExpanded && (
                    <div
                      id={panelId}
                      className="mt-4 space-y-4 rounded-lg bg-[var(--bg-tint)] px-4 py-4 sm:ml-15 sm:px-5"
                    >
                      <ul className="m-0 list-disc space-y-2 pl-5 text-body-scale text-[var(--text-primary)]">
                        {step.guidancePoints.map((point) => (
                          <li key={point} className="max-w-[65ch]">
                            {point}
                          </li>
                        ))}
                      </ul>

                      {step.fdaExample && (
                        <StatusCallout
                          tone="caution"
                          title="FDA regulatory example"
                        >
                          <p>{step.fdaExample}</p>
                        </StatusCallout>
                      )}
                    </div>
                  )}

                  {/* Official verified outbound links */}
                  <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-1 sm:ml-15">
                    <ExternalCitationLink
                      href={step.primaryAction.href}
                      variant="inline"
                    >
                      {step.primaryAction.label}
                    </ExternalCitationLink>
                    {step.secondaryAction && (
                      <ExternalCitationLink
                        href={step.secondaryAction.href}
                        variant="inline"
                      >
                        {step.secondaryAction.label}
                      </ExternalCitationLink>
                    )}
                  </div>
                </div>
                </ScrollReveal>
              </li>
            );
          })}
        </ol>
      </div>
    </SectionShell>
  );
}

import { useState } from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { CASE_STUDIES, EPISTEMIC_CAVEATS } from '../../data/caseStudies';
import { ExternalCitationLink } from '../ui/ExternalCitationLink';
import { ScrollReveal } from '../ui/ScrollReveal';
import { SectionShell } from '../ui/SectionShell';
import { SegmentedControl, type SegmentedOption } from '../ui/SegmentedControl';
import { StatusCallout } from '../ui/StatusCallout';

const CASE_OPTIONS: ReadonlyArray<SegmentedOption<string>> = CASE_STUDIES.map((study) => ({
  value: study.id,
  label: study.tabLabel,
}));

// Real-world Philippine case evidence inspector comparing original sources against manipulated ads.
export function CaseStudyBreakdown() {
  const [selectedCaseId, setSelectedCaseId] = useState<string>(CASE_STUDIES[0]?.id ?? '');
  const activeCase = CASE_STUDIES.find((study) => study.id === selectedCaseId) ?? CASE_STUDIES[0];

  if (!activeCase) {
    return null;
  }

  return (
    <SectionShell
      id="cases"
      title="Real-world Philippine deepfake cases"
      subtitle="Compare verified original recordings against manipulated health advertisements documented by Philippine fact-checkers and regulators."
    >
      <div className="space-y-6">
        <SegmentedControl
          options={CASE_OPTIONS}
          value={activeCase.id}
          onChange={setSelectedCaseId}
          ariaLabel="Select a documented case study"
          mode="tabs"
          idPrefix="case-study"
        />

        <article
          id={`case-study-panel-${activeCase.id}`}
          role="tabpanel"
          aria-labelledby={`case-study-option-${activeCase.id}`}
          className="overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
        >
          <div className="border-b border-[var(--border-hairline)] px-5 py-5 sm:px-6">
            <h3 className="text-body-scale font-semibold text-[var(--text-primary)]">
              {activeCase.title}
            </h3>
            <p className="text-sm-scale tabular-nums mt-1 text-[var(--text-muted)]">
              <span>{activeCase.incidentDate}</span>
              <span aria-hidden="true" className="mx-2">
                ·
              </span>
              <span>{activeCase.factCheckDate}</span>
            </p>
            <p className="text-body-scale mt-3 max-w-[65ch] text-[var(--text-muted)]">
              {activeCase.summary}
            </p>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[var(--border-hairline)] overflow-x-clip md:grid-cols-2 md:divide-x md:divide-y-0">
            <ScrollReveal variant="left" delayMs={40} className="flex flex-col">
              <div
                className="flex items-center gap-2 border-b border-[var(--border-hairline)] px-5 py-3 sm:px-6"
                style={{ backgroundColor: 'var(--semantic-verified-bg)' }}
              >
                <CheckCircle2
                  className="h-4 w-4 shrink-0"
                  style={{ color: 'var(--semantic-verified)' }}
                  aria-hidden="true"
                />
                <span
                  className="text-sm-scale font-semibold"
                  style={{ color: 'var(--semantic-verified)' }}
                >
                  Original verified source: {activeCase.originalSource.label}
                </span>
              </div>

              <div className="flex-1 space-y-4 px-5 py-5 sm:px-6">
                <div className="space-y-1">
                  <p className="text-sm-scale font-semibold text-[var(--text-muted)]">
                    Source context
                  </p>
                  <p className="text-body-scale text-[var(--text-primary)]">
                    {activeCase.originalSource.context}
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="text-sm-scale font-semibold text-[var(--text-muted)]">
                    Verified detail
                  </p>
                  <p className="text-body-scale text-[var(--text-primary)]">
                    {activeCase.originalSource.verifiedDetail}
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="right" delayMs={80} className="flex flex-col">
              <div
                className="flex items-center gap-2 border-b border-[var(--border-hairline)] px-5 py-3 sm:px-6"
                style={{ backgroundColor: 'var(--semantic-alert-bg)' }}
              >
                <AlertTriangle
                  className="h-4 w-4 shrink-0"
                  style={{ color: 'var(--semantic-alert)' }}
                  aria-hidden="true"
                />
                <span
                  className="text-sm-scale font-semibold"
                  style={{ color: 'var(--semantic-alert)' }}
                >
                  Manipulated claim: {activeCase.manipulatedClaim.label}
                </span>
              </div>

              <div className="flex-1 space-y-4 px-5 py-5 sm:px-6">
                <div className="space-y-1">
                  <p className="text-sm-scale font-semibold text-[var(--text-muted)]">
                    Fabricated claim
                  </p>
                  <p className="text-body-scale text-[var(--text-primary)]">
                    {activeCase.manipulatedClaim.claim}
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="text-sm-scale font-semibold text-[var(--text-muted)]">
                    Comparison cue observed
                  </p>
                  <p className="text-body-scale text-[var(--text-primary)]">
                    {activeCase.manipulatedClaim.cueObserved}
                  </p>
                </div>

                {activeCase.manipulatedClaim.exposureNote && (
                  <div className="space-y-1 border-t border-[var(--border-hairline)] pt-4">
                    <p className="text-sm-scale font-semibold text-[var(--text-muted)]">
                      Documented exposure metric
                    </p>
                    <p className="text-body-scale tabular-nums text-[var(--text-primary)]">
                      {activeCase.manipulatedClaim.exposureNote}
                    </p>
                  </div>
                )}
              </div>
            </ScrollReveal>
          </div>

          <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-tint)] px-5 py-2.5 sm:px-6">
            <ExternalCitationLink href={activeCase.factCheckSource.href} variant="inline">
              {activeCase.factCheckSource.label}
            </ExternalCitationLink>
          </div>
        </article>

        <ScrollReveal variant="up" delayMs={100}>
          <StatusCallout tone="caution" title={EPISTEMIC_CAVEATS.title} role="note">
            <div className="space-y-2.5">
              <p className="max-w-[65ch]">{EPISTEMIC_CAVEATS.summary}</p>
              <p className="max-w-[65ch] text-[var(--text-muted)]">{EPISTEMIC_CAVEATS.note}</p>
            </div>
          </StatusCallout>
        </ScrollReveal>
      </div>
    </SectionShell>
  );
}

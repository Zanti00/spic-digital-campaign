import type { PrebunkScenario } from '../types/campaign';

export interface PrebunkSummary {
  correctCount: number;
  answeredCount: number;
  totalCount: number;
  accuracyPercent: number;
  isComplete: boolean;
  takeawayTitle: string;
  takeawayDescription: string;
}

// Check whether a selected option ID matches a correct answer in the scenario.
export function isScenarioOptionCorrect(
  scenario: PrebunkScenario,
  optionId: string | undefined,
): boolean {
  if (!optionId) return false;
  const matched = scenario.options.find((option) => option.id === optionId);
  return Boolean(matched?.isCorrect);
}

// Compute deterministic prebunking progress, accuracy percentage, and inoculation takeaway copy.
export function calculatePrebunkSummary(
  scenarios: ReadonlyArray<PrebunkScenario>,
  answers: Readonly<Record<string, string>>,
): PrebunkSummary {
  const totalCount = scenarios.length;
  let answeredCount = 0;
  let correctCount = 0;

  for (const scenario of scenarios) {
    const selectedId = answers[scenario.id];
    if (!selectedId) continue;

    const matchedOption = scenario.options.find((option) => option.id === selectedId);
    if (!matchedOption) continue;

    answeredCount += 1;
    if (matchedOption.isCorrect) {
      correctCount += 1;
    }
  }

  const accuracyPercent =
    totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
  const isComplete = totalCount > 0 && answeredCount >= totalCount;

  if (totalCount === 0 || answeredCount === 0) {
    return {
      correctCount,
      answeredCount,
      totalCount,
      accuracyPercent,
      isComplete,
      takeawayTitle: 'Ready to begin the prebunking check',
      takeawayDescription:
        'Review each scenario cue to practice spotting manipulated health endorsements before encountering them on social feeds.',
    };
  }

  if (correctCount === totalCount) {
    return {
      correctCount,
      answeredCount,
      totalCount,
      accuracyPercent,
      isComplete,
      takeawayTitle: 'Strong prebunking instincts across every cue',
      takeawayDescription:
        'You spotted recycled footage, authority hijacking, redirect funnels, and recognized a genuine FDA advisory. Turn that awareness into a habit with the 3-step toolkit below.',
    };
  }

  if (accuracyPercent >= 50) {
    return {
      correctCount,
      answeredCount,
      totalCount,
      accuracyPercent,
      isComplete,
      takeawayTitle: 'Solid awareness, with a few cues still worth sharpening',
      takeawayDescription:
        'You caught major synthetic red flags, while urgency framing or official registry signals can still blur under quick scrolling. Use the 3-step verification toolkit below before sharing.',
    };
  }

  return {
    correctCount,
    answeredCount,
    totalCount,
    accuracyPercent,
    isComplete,
    takeawayTitle: 'Synthetic health ads are engineered to bypass quick judgment',
    takeawayDescription:
      'Familiar voices, medical titles, and urgent diabetes claims lower scrutiny on social feeds. Walk through the 3-step verification toolkit below so you never rely on first impressions alone.',
  };
}

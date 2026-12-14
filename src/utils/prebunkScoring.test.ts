import { describe, expect, it } from 'vitest';
import { PREBUNK_SCENARIOS } from '../data/prebunkScenarios';
import { calculatePrebunkSummary, isScenarioOptionCorrect } from './prebunkScoring';

describe('calculatePrebunkSummary', () => {
  it('returns zeroed progress and initial guidance when no answers are recorded', () => {
    const summary = calculatePrebunkSummary(PREBUNK_SCENARIOS, {});

    expect(summary.answeredCount).toBe(0);
    expect(summary.correctCount).toBe(0);
    expect(summary.totalCount).toBe(PREBUNK_SCENARIOS.length);
    expect(summary.accuracyPercent).toBe(0);
    expect(summary.isComplete).toBe(false);
    expect(summary.takeawayTitle).toBe('Ready to begin the prebunking check');
  });

  it('tracks partial answers accurately without marking complete', () => {
    const first = PREBUNK_SCENARIOS[0];
    const second = PREBUNK_SCENARIOS[1];
    const firstCorrect = first.options.find((opt) => opt.isCorrect)!.id;
    const secondWrong = second.options.find((opt) => !opt.isCorrect)!.id;

    const summary = calculatePrebunkSummary(PREBUNK_SCENARIOS, {
      [first.id]: firstCorrect,
      [second.id]: secondWrong,
    });

    expect(summary.answeredCount).toBe(2);
    expect(summary.correctCount).toBe(1);
    expect(summary.accuracyPercent).toBe(25);
    expect(summary.isComplete).toBe(false);
  });

  it('awards 100 percent and strong takeaway when all scenarios are answered correctly', () => {
    const allCorrectAnswers = Object.fromEntries(
      PREBUNK_SCENARIOS.map((scenario) => [
        scenario.id,
        scenario.options.find((opt) => opt.isCorrect)!.id,
      ]),
    );

    const summary = calculatePrebunkSummary(PREBUNK_SCENARIOS, allCorrectAnswers);

    expect(summary.answeredCount).toBe(PREBUNK_SCENARIOS.length);
    expect(summary.correctCount).toBe(PREBUNK_SCENARIOS.length);
    expect(summary.accuracyPercent).toBe(100);
    expect(summary.isComplete).toBe(true);
    expect(summary.takeawayTitle).toBe('Strong prebunking instincts across every cue');
  });

  it('marks complete with 0 percent and protective guidance when all answers are incorrect', () => {
    const allWrongAnswers = Object.fromEntries(
      PREBUNK_SCENARIOS.map((scenario) => [
        scenario.id,
        scenario.options.find((opt) => !opt.isCorrect)!.id,
      ]),
    );

    const summary = calculatePrebunkSummary(PREBUNK_SCENARIOS, allWrongAnswers);

    expect(summary.answeredCount).toBe(PREBUNK_SCENARIOS.length);
    expect(summary.correctCount).toBe(0);
    expect(summary.accuracyPercent).toBe(0);
    expect(summary.isComplete).toBe(true);
    expect(summary.takeawayTitle).toBe(
      'Synthetic health ads are engineered to bypass quick judgment',
    );
  });

  it('handles mid-range completion scores with balanced takeaway copy', () => {
    const answers = Object.fromEntries(
      PREBUNK_SCENARIOS.map((scenario, index) => [
        scenario.id,
        scenario.options.find((opt) => (index < 3 ? opt.isCorrect : !opt.isCorrect))!.id,
      ]),
    );

    const summary = calculatePrebunkSummary(PREBUNK_SCENARIOS, answers);

    expect(summary.correctCount).toBe(3);
    expect(summary.accuracyPercent).toBe(75);
    expect(summary.isComplete).toBe(true);
    expect(summary.takeawayTitle).toBe(
      'Solid awareness, with a few cues still worth sharpening',
    );
  });

  it('ignores unknown option IDs and handles empty scenario arrays without NaN', () => {
    const unknownAnswers = { [PREBUNK_SCENARIOS[0].id]: 'non-existent-option' };
    const ignored = calculatePrebunkSummary(PREBUNK_SCENARIOS, unknownAnswers);
    expect(ignored.answeredCount).toBe(0);
    expect(ignored.correctCount).toBe(0);

    const empty = calculatePrebunkSummary([], {});
    expect(empty.totalCount).toBe(0);
    expect(empty.accuracyPercent).toBe(0);
    expect(empty.isComplete).toBe(false);
    expect(isScenarioOptionCorrect(PREBUNK_SCENARIOS[0], undefined)).toBe(false);
  });
});

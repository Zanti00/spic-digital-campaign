import type { GovernanceCategory, GovernanceItem } from '../types/campaign';

export type GovernanceCategoryCounts = Record<GovernanceCategory, number>;

// Filters governance items by category while preserving source order and immutability.
export function filterGovernanceItems(
  items: readonly GovernanceItem[],
  category: GovernanceCategory,
): GovernanceItem[] {
  if (category === 'all') {
    return [...items];
  }
  return items.filter((item) => item.category === category);
}

// Computes item counts across all governance filter buckets for segmented controls.
export function countByGovernanceCategory(
  items: readonly GovernanceItem[],
): GovernanceCategoryCounts {
  const counts: GovernanceCategoryCounts = {
    all: items.length,
    enacted: 0,
    pending: 0,
    global: 0,
  };

  for (const item of items) {
    counts[item.category] += 1;
  }

  return counts;
}

import { describe, expect, it } from 'vitest';
import { GOVERNANCE_ITEMS } from '../data/governanceData';
import { countByGovernanceCategory, filterGovernanceItems } from './governanceFilter';

describe('governanceFilter', () => {
  it('returns all items as a shallow copy when category is all', () => {
    const result = filterGovernanceItems(GOVERNANCE_ITEMS, 'all');
    expect(result).toHaveLength(GOVERNANCE_ITEMS.length);
    expect(result).not.toBe(GOVERNANCE_ITEMS);
    expect(result).toEqual(GOVERNANCE_ITEMS);
  });

  it('filters enacted Philippine laws accurately', () => {
    const result = filterGovernanceItems(GOVERNANCE_ITEMS, 'enacted');
    expect(result).toHaveLength(4);
    expect(result.every((item) => item.category === 'enacted')).toBe(true);
    expect(result.map((item) => item.id)).toContain('ra-10173-npc');
  });

  it('filters pending 20th Congress bills accurately', () => {
    const result = filterGovernanceItems(GOVERNANCE_ITEMS, 'pending');
    expect(result).toHaveLength(6);
    expect(result.every((item) => item.category === 'pending')).toBe(true);
    expect(result.map((item) => item.id)).toContain('sb-2620');
  });

  it('filters global ethics and technical standards accurately', () => {
    const result = filterGovernanceItems(GOVERNANCE_ITEMS, 'global');
    expect(result).toHaveLength(3);
    expect(result.every((item) => item.category === 'global')).toBe(true);
    expect(result.map((item) => item.id)).toContain('c2pa-nist');
  });

  it('computes accurate counts for every category bucket', () => {
    const counts = countByGovernanceCategory(GOVERNANCE_ITEMS);
    expect(counts).toEqual({
      all: 13,
      enacted: 4,
      pending: 6,
      global: 3,
    });
  });

  it('handles an empty dataset without error', () => {
    expect(filterGovernanceItems([], 'pending')).toEqual([]);
    expect(countByGovernanceCategory([])).toEqual({
      all: 0,
      enacted: 0,
      pending: 0,
      global: 0,
    });
  });
});

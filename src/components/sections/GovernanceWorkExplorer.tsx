import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  GOVERNANCE_ITEMS,
  STAKEHOLDER_MATRIX,
  WORKFORCE_STATS,
} from '../../data/governanceData';
import type { GovernanceCategory, GovernanceItem } from '../../types/campaign';
import { countByGovernanceCategory, filterGovernanceItems } from '../../utils/governanceFilter';
import { ExternalCitationLink } from '../ui/ExternalCitationLink';
import { AnimatedMetricValue, ScrollReveal } from '../ui/ScrollReveal';
import { SectionShell } from '../ui/SectionShell';
import { SegmentedControl, type SegmentedOption } from '../ui/SegmentedControl';

function getStatusStyle(category: GovernanceItem['category']): {
  backgroundColor: string;
  color: string;
} {
  if (category === 'enacted') {
    return {
      backgroundColor: 'var(--semantic-verified-bg)',
      color: 'var(--semantic-verified)',
    };
  }
  if (category === 'pending') {
    return {
      backgroundColor: 'var(--semantic-caution-bg)',
      color: 'var(--semantic-caution)',
    };
  }
  return {
    backgroundColor: 'var(--bg-tint)',
    color: 'var(--text-muted)',
  };
}

// Filterable Philippine AI laws/bills explorer, ILO/WEF workforce impact band, and 5-group stakeholder matrix.
export function GovernanceWorkExplorer() {
  const [selectedCategory, setSelectedCategory] = useState<GovernanceCategory>('all');
  const rowRefs = useRef<Map<string, HTMLElement>>(new Map());
  const prevTopsRef = useRef<Map<string, number>>(new Map());

  const counts = useMemo(() => countByGovernanceCategory(GOVERNANCE_ITEMS), []);
  const visibleItems = useMemo(
    () => filterGovernanceItems(GOVERNANCE_ITEMS, selectedCategory),
    [selectedCategory],
  );

  const filterOptions: ReadonlyArray<SegmentedOption<GovernanceCategory>> = useMemo(
    () => [
      { value: 'all', label: 'All', count: counts.all },
      { value: 'enacted', label: 'Enacted PH Laws', count: counts.enacted },
      { value: 'pending', label: 'Pending 20th Congress', count: counts.pending },
      { value: 'global', label: 'Global Standards', count: counts.global },
    ],
    [counts],
  );

  // Capture current vertical positions right before filtering for FLIP object constancy.
  const handleCategoryChange = (nextCategory: GovernanceCategory) => {
    const nextPositions = new Map<string, number>();
    rowRefs.current.forEach((node, id) => {
      nextPositions.set(id, node.getBoundingClientRect().top);
    });
    prevTopsRef.current = nextPositions;
    setSelectedCategory(nextCategory);
  };

  useLayoutEffect(() => {
    const prevTops = prevTopsRef.current;
    if (prevTops.size === 0) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      prevTopsRef.current = new Map();
      return;
    }

    const animatedNodes: HTMLElement[] = [];

    visibleItems.forEach((item) => {
      const node = rowRefs.current.get(item.id);
      const oldTop = prevTops.get(item.id);
      if (!node || oldTop === undefined) return;

      const deltaY = oldTop - node.getBoundingClientRect().top;
      if (Math.abs(deltaY) < 1) return;

      node.style.transition = 'none';
      node.style.transform = `translate3d(0, ${deltaY}px, 0)`;
      animatedNodes.push(node);
    });

    prevTopsRef.current = new Map();

    if (animatedNodes.length === 0) return;

    const frameId = window.requestAnimationFrame(() => {
      animatedNodes.forEach((node) => {
        node.style.transition = 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)';
        node.style.transform = 'translate3d(0, 0, 0)';
      });
    });

    return () => {
      window.cancelAnimationFrame(frameId);
      animatedNodes.forEach((node) => {
        node.style.transition = '';
        node.style.transform = '';
      });
    };
  }, [visibleItems]);

  return (
    <SectionShell
      id="governance"
      title="Philippine AI laws, ethics, and future of work"
      subtitle="Distinguish active Philippine laws from pending 20th Congress bills, review national workforce impact data, and see how five stakeholder groups share accountability."
    >
      {/* Part A: Legal and Ethical Frameworks Explorer */}
      <div className="space-y-5">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
          <SegmentedControl
            options={filterOptions}
            value={selectedCategory}
            onChange={handleCategoryChange}
            ariaLabel="Filter legal and ethical frameworks"
            mode="tabs"
            idPrefix="governance-filter"
          />
          <p
            aria-live="polite"
            className="text-sm-scale shrink-0 tabular-nums text-[var(--text-muted)]"
          >
            Showing {visibleItems.length} of {counts.all} documented instruments
          </p>
        </div>

        <div
          id={`governance-filter-panel-${selectedCategory}`}
          role="tabpanel"
          aria-labelledby={`governance-filter-option-${selectedCategory}`}
          className="divide-y divide-[var(--border-hairline)] overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
        >
          {visibleItems.map((item) => {
            const statusStyle = getStatusStyle(item.category);

            return (
              <article
                key={item.id}
                ref={(el) => {
                  if (el) {
                    rowRefs.current.set(item.id, el);
                  } else {
                    rowRefs.current.delete(item.id);
                  }
                }}
                className="grid grid-cols-1 gap-4 px-5 py-5 sm:px-6 lg:grid-cols-12 lg:gap-6"
              >
                <div className="space-y-2 lg:col-span-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-body-scale tabular-nums font-semibold text-[var(--text-primary)]">
                      {item.code}
                    </span>
                    <span
                      className="inline-flex items-center rounded px-2 py-0.5 text-sm-scale font-semibold"
                      style={statusStyle}
                    >
                      {item.statusLabel}
                    </span>
                  </div>
                  <h3 className="text-body-scale font-medium text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="text-sm-scale tabular-nums text-[var(--text-muted)]">
                    {item.dateOrSession}
                  </p>
                </div>

                <div className="space-y-2.5 lg:col-span-8">
                  <p className="text-body-scale max-w-[65ch] text-[var(--text-primary)]">
                    {item.summary}
                  </p>
                  <p className="text-body-scale max-w-[65ch] text-[var(--text-muted)]">
                    <span className="font-semibold text-[var(--text-primary)]">
                      Relevance to deepfake ads:{' '}
                    </span>
                    {item.relevanceToDeepfakes}
                  </p>
                  {item.sourceUrl ? (
                    <div className="pt-0.5">
                      <ExternalCitationLink href={item.sourceUrl} variant="inline">
                        {item.sourceLabel}
                      </ExternalCitationLink>
                    </div>
                  ) : (
                    <p className="text-sm-scale pt-1 text-[var(--text-muted)]">
                      Source: {item.sourceLabel}
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Part B: Future of Work Impact Band */}
      <div className="mt-14 border-t border-[var(--border-hairline)] pt-12">
        <h3 className="font-display text-heading-scale font-normal text-[var(--text-primary)]">
          Future of work impact in the Philippines
        </h3>
        <p className="text-body-scale mt-2.5 max-w-[65ch] text-[var(--text-muted)]">
          Verified International Labour Organization and World Economic Forum findings highlight how
          generative AI affects Philippine employment alongside synthetic media risks.
        </p>

        <ul className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--border-hairline)] sm:grid-cols-2 lg:grid-cols-4">
          {WORKFORCE_STATS.map((stat, index) => (
            <li
              key={stat.id}
              className="flex flex-col justify-between gap-4 bg-[var(--bg-surface)] p-5 sm:p-6"
            >
              <ScrollReveal variant="up" delayMs={index * 45} className="flex h-full flex-col justify-between gap-4">
                <div className="space-y-2">
                  <p
                    className="text-heading-scale tabular-nums font-bold"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    <AnimatedMetricValue figure={stat.figure} />
                  </p>
                  <p className="text-body-scale font-semibold text-[var(--text-primary)]">
                    {stat.label}
                  </p>
                  <p className="text-body-scale text-[var(--text-muted)]">{stat.detail}</p>
                </div>
                <p className="text-sm-scale tabular-nums text-[var(--text-muted)]">{stat.source}</p>
              </ScrollReveal>
            </li>
          ))}
        </ul>
      </div>

      {/* Part C: Five-Group Stakeholder Recommendations Matrix */}
      <div className="mt-14 border-t border-[var(--border-hairline)] pt-12">
        <h3 className="font-display text-heading-scale font-normal text-[var(--text-primary)]">
          Shared accountability across five stakeholder groups
        </h3>
        <p className="text-body-scale mt-2.5 max-w-[65ch] text-[var(--text-muted)]">
          Coordinated actions and enabling mechanisms mapped from Report Table 1 for platforms,
          regulators, institutions, educators, and families.
        </p>

        <ScrollReveal variant="up" delayMs={60}>
          <div className="mt-8 hidden overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] md:block">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">
              Five-group stakeholder recommendations matrix from Report Table 1
            </caption>
            <thead className="border-b border-[var(--border-hairline)] bg-[var(--bg-tint)]">
              <tr>
                <th
                  scope="col"
                  className="w-[26%] px-5 py-3.5 text-sm-scale font-semibold text-[var(--text-primary)]"
                >
                  Stakeholder group
                </th>
                <th
                  scope="col"
                  className="w-[46%] px-5 py-3.5 text-sm-scale font-semibold text-[var(--text-primary)]"
                >
                  Recommended action
                </th>
                <th
                  scope="col"
                  className="w-[28%] px-5 py-3.5 text-sm-scale font-semibold text-[var(--text-primary)]"
                >
                  Enabling mechanism
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-hairline)]">
              {STAKEHOLDER_MATRIX.map((row) => (
                <tr key={row.group}>
                  <th
                    scope="row"
                    className="px-5 py-4 align-top text-body-scale font-semibold text-[var(--text-primary)]"
                  >
                    {row.group}
                  </th>
                  <td className="px-5 py-4 align-top text-body-scale text-[var(--text-primary)]">
                    {row.action}
                  </td>
                  <td className="px-5 py-4 align-top text-body-scale text-[var(--text-muted)]">
                    {row.mechanism}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <ul className="mt-6 divide-y divide-[var(--border-hairline)] overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] md:hidden">
          {STAKEHOLDER_MATRIX.map((row) => (
            <li key={row.group} className="space-y-3 px-4 py-5">
              <p className="text-body-scale font-semibold text-[var(--text-primary)]">
                {row.group}
              </p>
              <div className="space-y-1">
                <p className="text-sm-scale font-semibold text-[var(--text-muted)]">
                  Recommended action
                </p>
                <p className="text-body-scale text-[var(--text-primary)]">{row.action}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm-scale font-semibold text-[var(--text-muted)]">
                  Enabling mechanism
                </p>
                <p className="text-body-scale text-[var(--text-muted)]">{row.mechanism}</p>
              </div>
            </li>
          ))}
          </ul>
        </ScrollReveal>
      </div>
    </SectionShell>
  );
}

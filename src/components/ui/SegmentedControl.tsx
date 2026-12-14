import { useRef, type KeyboardEvent } from 'react';

export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
  count?: number;
}

export interface SegmentedControlProps<T extends string> {
  options: ReadonlyArray<SegmentedOption<T>>;
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  mode?: 'tabs' | 'radio';
  idPrefix?: string;
  className?: string;
}

// Accessible connected segmented control with keyboard arrow navigation and 44px touch targets.
export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  mode = 'tabs',
  idPrefix,
  className = '',
}: SegmentedControlProps<T>) {
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const isTabMode = mode === 'tabs';

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    const count = options.length;
    if (count === 0) return;

    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (currentIndex + 1) % count;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (currentIndex - 1 + count) % count;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = count - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const targetOption = options[nextIndex];
      if (targetOption) {
        onChange(targetOption.value);
        buttonRefs.current[nextIndex]?.focus();
      }
    }
  };

  return (
    <div
      role={isTabMode ? 'tablist' : 'radiogroup'}
      aria-label={ariaLabel}
      className={`inline-flex max-w-full flex-wrap items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-tint)] p-1 ${className}`.trim()}
    >
      {options.map((option, index) => {
        const isSelected = option.value === value;
        const itemId = idPrefix ? `${idPrefix}-option-${option.value}` : undefined;
        const controlsId =
          isTabMode && idPrefix ? `${idPrefix}-panel-${option.value}` : undefined;

        return (
          <button
            key={option.value}
            ref={(el) => {
              buttonRefs.current[index] = el;
            }}
            id={itemId}
            type="button"
            role={isTabMode ? 'tab' : 'radio'}
            aria-selected={isTabMode ? isSelected : undefined}
            aria-checked={!isTabMode ? isSelected : undefined}
            aria-controls={controlsId}
            tabIndex={isSelected ? 0 : -1}
            onClick={() => onChange(option.value)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-md px-3.5 py-2 text-sm-scale transition-[background-color,color,transform] duration-[180ms] ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] ${
              isSelected
                ? 'bg-[var(--accent-primary)] font-semibold text-[var(--text-on-accent)]'
                : 'bg-transparent font-medium text-[var(--text-muted)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]'
            }`}
          >
            <span>{option.label}</span>
            {typeof option.count === 'number' && (
              <span
                className={`tabular-nums ${
                  isSelected ? 'opacity-90' : 'text-[var(--text-muted)]'
                }`}
              >
                ({option.count})
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

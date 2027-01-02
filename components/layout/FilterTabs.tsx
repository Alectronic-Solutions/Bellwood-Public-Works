"use client";

interface FilterTabsProps {
  label: string;
  options: { value: string; label: string; count: number }[];
  value: string;
  onChange: (value: string) => void;
}

/** One press filters the list. Every option is in view, with how many items it holds. */
export function FilterTabs({ label, options, value, onChange }: FilterTabsProps) {
  return (
    <div role="group" aria-label={label} className="filter-tabs">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
        >
          {option.label} <span className="filter-count">{option.count}</span>
        </button>
      ))}
    </div>
  );
}

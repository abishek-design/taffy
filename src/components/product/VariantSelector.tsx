import type { AgeGroup } from '../../types/store';

interface VariantSelectorProps {
  ageGroups: AgeGroup[];
  selectedSize: AgeGroup | null;
  onSelect: (size: AgeGroup) => void;
  validationError?: string;
}

export function VariantSelector({
  ageGroups,
  selectedSize,
  onSelect,
  validationError,
}: VariantSelectorProps) {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-[var(--foreground)]">
          Select Age / Size
        </span>
        {selectedSize && (
          <span className="text-xs font-medium text-[var(--muted-foreground)] tabular-nums">
            Selected: {selectedSize}
          </span>
        )}
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Age size selector">
        {ageGroups.map((size) => {
          const active = selectedSize === size;
          return (
            <button
              key={size}
              type="button"
              onClick={() => onSelect(size)}
              aria-pressed={active}
              className={`min-h-[42px] px-4 py-2 rounded-lg text-sm font-medium border transition-colors cursor-pointer tabular-nums whitespace-nowrap ${
                active
                  ? 'bg-[var(--foreground)] text-white border-[var(--foreground)]'
                  : 'bg-white text-[var(--foreground)] border-[var(--border)] hover:border-[var(--foreground)]'
              }`}
            >
              {size}
            </button>
          );
        })}
      </div>

      {validationError && (
        <p role="alert" className="text-xs font-medium text-[var(--primary)]">
          {validationError}
        </p>
      )}
    </div>
  );
}

import { SlidersHorizontal, X } from 'lucide-react';
import type { FilterState, SortOption } from '../../types/store';
import { SortSelect } from './SortSelect';

interface CollectionToolbarProps {
  totalCount: number;
  collectionTotal: number;
  activeFilterCount: number;
  filters: FilterState;
  sortBy: SortOption;
  onSortChange: (value: SortOption) => void;
  onOpenFilters: () => void;
  onChangeFilters: (next: FilterState) => void;
  onClearFilters: () => void;
}

export function CollectionToolbar({
  totalCount,
  collectionTotal,
  activeFilterCount,
  filters,
  sortBy,
  onSortChange,
  onOpenFilters,
  onChangeFilters,
  onClearFilters,
}: CollectionToolbarProps) {
  return (
    <div className="mb-6">
      {/* Main Toolbar Row: FILTER AND SORT on left, Sort + Count on right */}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3.5 border-b border-neutral-200">
        <button
          type="button"
          onClick={onOpenFilters}
          className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.08em] text-neutral-900 hover:text-black cursor-pointer py-1.5 focus-visible:outline-2 focus-visible:outline-black"
        >
          <SlidersHorizontal className="w-4 h-4 text-neutral-600" aria-hidden="true" />
          <span>
            FILTER AND SORT{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
          </span>
        </button>

        <div className="flex items-center justify-between sm:justify-end gap-4 sm:gap-7 w-full sm:w-auto">
          <SortSelect value={sortBy} onChange={onSortChange} />
          <p
            className="text-[11px] font-medium uppercase tracking-[0.08em] text-neutral-500 tabular-nums whitespace-nowrap"
            aria-live="polite"
          >
            {totalCount} OF {collectionTotal} PRODUCTS
          </p>
        </div>
      </div>

      {/* Active Filter Chips Bar */}
      <div className="pt-3 flex items-center flex-wrap gap-2.5">
        {filters.inStockOnly ? (
          <button
            type="button"
            onClick={() => onChangeFilters({ ...filters, inStockOnly: false })}
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-neutral-100 hover:bg-neutral-200 text-xs text-neutral-800 rounded-sm cursor-pointer transition-colors"
          >
            <span>In stock</span>
            <X className="w-3 h-3" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onChangeFilters({ ...filters, inStockOnly: true })}
            className="inline-flex items-center gap-1.5 px-3 py-1 border border-neutral-200 hover:border-neutral-400 text-xs text-neutral-600 rounded-sm cursor-pointer transition-colors"
          >
            <span>In stock only</span>
          </button>
        )}

        {filters.genders.map((gender) => (
          <button
            key={gender}
            type="button"
            onClick={() =>
              onChangeFilters({
                ...filters,
                genders: filters.genders.filter((g) => g !== gender),
              })
            }
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-neutral-100 hover:bg-neutral-200 text-xs text-neutral-800 rounded-sm cursor-pointer transition-colors"
          >
            <span>{gender}</span>
            <X className="w-3 h-3" aria-hidden="true" />
          </button>
        ))}

        {filters.ageGroups.map((age) => (
          <button
            key={age}
            type="button"
            onClick={() =>
              onChangeFilters({
                ...filters,
                ageGroups: filters.ageGroups.filter((a) => a !== age),
              })
            }
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-neutral-100 hover:bg-neutral-200 text-xs text-neutral-800 rounded-sm cursor-pointer transition-colors"
          >
            <span>{age}</span>
            <X className="w-3 h-3" aria-hidden="true" />
          </button>
        ))}

        {(filters.minPrice !== null || filters.maxPrice !== null) && (
          <button
            type="button"
            onClick={() =>
              onChangeFilters({ ...filters, minPrice: null, maxPrice: null })
            }
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-neutral-100 hover:bg-neutral-200 text-xs text-neutral-800 rounded-sm cursor-pointer transition-colors"
          >
            <span>
              ₹{filters.minPrice ?? 0} – ₹{filters.maxPrice ?? 'Max'}
            </span>
            <X className="w-3 h-3" aria-hidden="true" />
          </button>
        )}

        {filters.searchQuery.trim() && (
          <button
            type="button"
            onClick={() => onChangeFilters({ ...filters, searchQuery: '' })}
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-neutral-100 hover:bg-neutral-200 text-xs text-neutral-800 rounded-sm cursor-pointer transition-colors"
          >
            <span>“{filters.searchQuery.trim()}”</span>
            <X className="w-3 h-3" aria-hidden="true" />
          </button>
        )}

        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={onClearFilters}
            className="text-xs text-neutral-500 hover:text-black underline underline-offset-4 px-1.5 py-1 cursor-pointer"
          >
            Clear all
          </button>
        )}
      </div>
    </div>
  );
}

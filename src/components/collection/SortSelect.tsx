import type { SortOption } from '../../types/store';

interface SortSelectProps {
  value: SortOption;
  onChange: (value: SortOption) => void;
}

export function SortSelect({ value, onChange }: SortSelectProps) {
  return (
    <div className="inline-flex items-center shrink-0">
      <label htmlFor="collection-sort" className="sr-only">
        Sort products
      </label>
      <select
        id="collection-sort"
        value={value}
        onChange={(e) => onChange(e.target.value as SortOption)}
        aria-label="Sort products"
        className="h-9 pl-2 pr-6 bg-transparent text-[11px] font-medium uppercase tracking-[0.08em] text-neutral-900 focus:outline-2 focus:outline-black cursor-pointer"
      >
        <option value="featured">FEATURED</option>
        <option value="newest">DATE, NEW TO OLD</option>
        <option value="price-asc">PRICE, LOW TO HIGH</option>
        <option value="price-desc">PRICE, HIGH TO LOW</option>
      </select>
    </div>
  );
}

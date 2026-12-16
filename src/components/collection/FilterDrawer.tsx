import { Minus, Plus, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type { AgeGroup, FilterState, Gender, Product } from '../../types/store';
import { filterProducts } from '../../utils/catalog';

interface FilterDrawerProps {
  isOpen: boolean;
  filters: FilterState;
  collectionProducts: Product[];
  onApply: (next: FilterState) => void;
  onClearAll: () => void;
  onClose: () => void;
}

type FilterGender = 'Boys' | 'Girls';

const GENDER_OPTIONS: FilterGender[] = ['Boys', 'Girls'];
const AGE_OPTIONS: AgeGroup[] = [
  '2-3 Years',
  '3-4 Years',
  '5-6 Years',
  '7-8 Years',
  '9-10 Years',
  '11-12 Years',
];

export function FilterDrawer({
  isOpen,
  filters,
  collectionProducts,
  onApply,
  onClearAll,
  onClose,
}: FilterDrawerProps) {
  const [staged, setStaged] = useState<FilterState>(filters);
  const [openSections, setOpenSections] = useState({
    stock: true,
    gender: true,
    size: true,
    price: false,
  });

  useEffect(() => {
    if (isOpen) {
      setStaged(filters);
    }
  }, [isOpen, filters]);

  const stagedMatchCount = useMemo(
    () => filterProducts(collectionProducts, staged).length,
    [collectionProducts, staged]
  );

  const genderCounts = useMemo(() => {
    return GENDER_OPTIONS.reduce<Record<FilterGender, number>>(
      (acc, g) => {
        acc[g] = collectionProducts.filter(
          (p) => p.gender === g || p.gender === 'Unisex'
        ).length;
        return acc;
      },
      { Boys: 0, Girls: 0 }
    );
  }, [collectionProducts]);

  const ageCounts = useMemo(() => {
    return AGE_OPTIONS.reduce<Record<AgeGroup, number>>(
      (acc, age) => {
        acc[age] = collectionProducts.filter((p) => p.ageGroups.includes(age)).length;
        return acc;
      },
      {
        '2-3 Years': 0,
        '3-4 Years': 0,
        '5-6 Years': 0,
        '7-8 Years': 0,
        '9-10 Years': 0,
        '11-12 Years': 0,
      }
    );
  }, [collectionProducts]);

  if (!isOpen) {
    return null;
  }

  const toggleSection = (key: keyof typeof openSections) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleGender = (gender: Gender) => {
    const exists = staged.genders.includes(gender);
    const genders = exists
      ? staged.genders.filter((g) => g !== gender)
      : [...staged.genders, gender];
    setStaged({ ...staged, genders });
  };

  const toggleAge = (age: AgeGroup) => {
    const exists = staged.ageGroups.includes(age);
    const ageGroups = exists
      ? staged.ageGroups.filter((a) => a !== age)
      : [...staged.ageGroups, age];
    setStaged({ ...staged, ageGroups });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-start"
      role="dialog"
      aria-modal="true"
      aria-label="Filter and sort products"
    >
      <div className="fixed inset-0 bg-black/45" onClick={onClose} aria-hidden="true" />
      <aside className="relative w-full max-w-[360px] bg-white h-full flex flex-col shadow-2xl z-10">
        {/* Drawer Header */}
        <div className="flex items-start justify-between px-5 py-4 border-b border-neutral-200">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-neutral-900">
              FILTER AND SORT
            </h2>
            <p className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.08em] text-neutral-500 tabular-nums">
              {stagedMatchCount} OF {collectionProducts.length} PRODUCTS
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close filter drawer"
            className="w-8 h-8 -mr-1 -mt-1 flex items-center justify-center rounded-md text-neutral-700 hover:bg-neutral-100 hover:text-black cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Collapsible Filter Sections */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
          {/* STOCK */}
          <div className="pb-4 border-b border-neutral-100">
            <button
              type="button"
              onClick={() => toggleSection('stock')}
              aria-expanded={openSections.stock}
              className="w-full flex items-center gap-2 text-left text-[11px] font-semibold uppercase tracking-[0.1em] text-neutral-900 cursor-pointer"
            >
              {openSections.stock ? (
                <Minus className="w-3.5 h-3.5 text-neutral-600" aria-hidden="true" />
              ) : (
                <Plus className="w-3.5 h-3.5 text-neutral-600" aria-hidden="true" />
              )}
              <span>STOCK</span>
            </button>

            {openSections.stock && (
              <div className="mt-3.5 flex items-center gap-3">
                <button
                  type="button"
                  role="switch"
                  aria-checked={staged.inStockOnly}
                  aria-label="In stock only"
                  onClick={() => setStaged({ ...staged, inStockOnly: !staged.inStockOnly })}
                  className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                    staged.inStockOnly ? 'bg-black' : 'bg-neutral-300'
                  }`}
                >
                  <span
                    className={`inline-block h-3.5 w-3.5 rounded-full bg-white transition-transform ${
                      staged.inStockOnly ? 'translate-x-[18px]' : 'translate-x-[3px]'
                    }`}
                  />
                </button>
                <span className="text-xs text-neutral-800">In stock</span>
              </div>
            )}
          </div>

          {/* GENDER */}
          <div className="pb-4 border-b border-neutral-100">
            <button
              type="button"
              onClick={() => toggleSection('gender')}
              aria-expanded={openSections.gender}
              className="w-full flex items-center gap-2 text-left text-[11px] font-semibold uppercase tracking-[0.1em] text-neutral-900 cursor-pointer"
            >
              {openSections.gender ? (
                <Minus className="w-3.5 h-3.5 text-neutral-600" aria-hidden="true" />
              ) : (
                <Plus className="w-3.5 h-3.5 text-neutral-600" aria-hidden="true" />
              )}
              <span>GENDER</span>
            </button>

            {openSections.gender && (
              <div className="mt-3.5 space-y-2.5">
                {GENDER_OPTIONS.map((gender) => (
                  <label
                    key={gender}
                    className="flex items-center gap-2.5 text-xs text-neutral-800 cursor-pointer select-none"
                  >
                    <input
                      type="checkbox"
                      checked={staged.genders.includes(gender)}
                      onChange={() => toggleGender(gender)}
                      className="w-3.5 h-3.5 rounded-xs accent-blue-600 border-neutral-300 cursor-pointer"
                    />
                    <span>
                      {gender} ({genderCounts[gender]})
                    </span>
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* SIZE (AGE GROUP) */}
          <div className="pb-4 border-b border-neutral-100">
            <button
              type="button"
              onClick={() => toggleSection('size')}
              aria-expanded={openSections.size}
              className="w-full flex items-center gap-2 text-left text-[11px] font-semibold uppercase tracking-[0.1em] text-neutral-900 cursor-pointer"
            >
              {openSections.size ? (
                <Minus className="w-3.5 h-3.5 text-neutral-600" aria-hidden="true" />
              ) : (
                <Plus className="w-3.5 h-3.5 text-neutral-600" aria-hidden="true" />
              )}
              <span>SIZE (AGE GROUP)</span>
            </button>

            {openSections.size && (
              <div className="mt-3.5 space-y-2.5">
                {AGE_OPTIONS.map((age) => (
                  <label
                    key={age}
                    className="flex items-center gap-2.5 text-xs text-neutral-800 cursor-pointer select-none tabular-nums"
                  >
                    <input
                      type="checkbox"
                      checked={staged.ageGroups.includes(age)}
                      onChange={() => toggleAge(age)}
                      className="w-3.5 h-3.5 rounded-xs accent-blue-600 border-neutral-300 cursor-pointer"
                    />
                    <span>
                      {age} ({ageCounts[age]})
                    </span>
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* PRICE */}
          <div>
            <button
              type="button"
              onClick={() => toggleSection('price')}
              aria-expanded={openSections.price}
              className="w-full flex items-center gap-2 text-left text-[11px] font-semibold uppercase tracking-[0.1em] text-neutral-900 cursor-pointer"
            >
              {openSections.price ? (
                <Minus className="w-3.5 h-3.5 text-neutral-600" aria-hidden="true" />
              ) : (
                <Plus className="w-3.5 h-3.5 text-neutral-600" aria-hidden="true" />
              )}
              <span>PRICE (INR)</span>
            </button>

            {openSections.price && (
              <div className="mt-3.5 grid grid-cols-2 gap-2.5">
                <div>
                  <label
                    htmlFor="drawer-min-price"
                    className="block text-[11px] text-neutral-500 mb-1"
                  >
                    Min (₹)
                  </label>
                  <input
                    id="drawer-min-price"
                    type="number"
                    min={0}
                    step={100}
                    placeholder="500"
                    value={staged.minPrice ?? ''}
                    onChange={(e) => {
                      const raw = e.target.value;
                      setStaged({
                        ...staged,
                        minPrice: raw === '' ? null : Number(raw),
                      });
                    }}
                    className="w-full h-9 px-2.5 rounded border border-neutral-300 bg-white text-xs tabular-nums focus:outline-2 focus:outline-black"
                  />
                </div>
                <div>
                  <label
                    htmlFor="drawer-max-price"
                    className="block text-[11px] text-neutral-500 mb-1"
                  >
                    Max (₹)
                  </label>
                  <input
                    id="drawer-max-price"
                    type="number"
                    min={0}
                    step={100}
                    placeholder="3000"
                    value={staged.maxPrice ?? ''}
                    onChange={(e) => {
                      const raw = e.target.value;
                      setStaged({
                        ...staged,
                        maxPrice: raw === '' ? null : Number(raw),
                      });
                    }}
                    className="w-full h-9 px-2.5 rounded border border-neutral-300 bg-white text-xs tabular-nums focus:outline-2 focus:outline-black"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sticky Bottom Action Bar: CLEAR | Pink APPLY */}
        <div className="px-6 py-4 border-t border-neutral-200 bg-white flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => {
              onClearAll();
              onClose();
            }}
            className="text-[11px] font-semibold uppercase tracking-[0.12em] underline underline-offset-4 text-neutral-900 hover:text-black cursor-pointer px-2 py-2"
          >
            CLEAR
          </button>
          <button
            type="button"
            onClick={() => {
              onApply(staged);
              onClose();
            }}
            className="flex-1 max-w-[180px] h-11 rounded-lg bg-[#F48FB1] hover:bg-[#EC4899] text-white text-xs font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer"
          >
            APPLY
          </button>
        </div>
      </aside>
    </div>
  );
}

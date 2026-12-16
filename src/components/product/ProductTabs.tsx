import { useState } from 'react';
import type { Product } from '../../types/store';

type TabKey = 'materials' | 'shipping' | 'size-guide';

const SIZE_GUIDE_ROWS = [
  { age: '2-3 Years', height: '92–98 cm', chest: '53 cm', waist: '51 cm' },
  { age: '3-4 Years', height: '98–104 cm', chest: '55 cm', waist: '52 cm' },
  { age: '5-6 Years', height: '110–116 cm', chest: '59 cm', waist: '55 cm' },
  { age: '7-8 Years', height: '122–128 cm', chest: '64 cm', waist: '58 cm' },
  { age: '9-10 Years', height: '134–140 cm', chest: '70 cm', waist: '61 cm' },
  { age: '11-12 Years', height: '146–152 cm', chest: '76 cm', waist: '65 cm' },
];

export function ProductTabs({ product }: { product: Product }) {
  const [activeTab, setActiveTab] = useState<TabKey>('materials');

  const tabs: { key: TabKey; label: string }[] = [
    { key: 'materials', label: 'Materials & Care' },
    { key: 'shipping', label: 'Shipping & Returns' },
    { key: 'size-guide', label: 'Size Guide' },
  ];

  return (
    <section className="mt-12 pt-10 border-t border-[var(--border)]" aria-label="Product details">
      <div
        role="tablist"
        aria-label="Product specification tabs"
        className="flex items-center gap-2 border-b border-[var(--border)] overflow-x-auto"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              id={`tab-${tab.key}`}
              aria-selected={isActive}
              aria-controls={`panel-${tab.key}`}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'border-[var(--foreground)] text-[var(--foreground)]'
                  : 'border-transparent text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="pt-6">
        {activeTab === 'materials' && (
          <div
            role="tabpanel"
            id="panel-materials"
            aria-labelledby="tab-materials"
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            <div className="space-y-4">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">
                  Fabric &amp; Material
                </h3>
                <p className="mt-1.5 text-sm text-[var(--foreground)] leading-relaxed">
                  {product.material}
                </p>
              </div>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">
                  Pack Contents &amp; Style Code
                </h3>
                <p className="mt-1.5 text-sm text-[var(--foreground)]">
                  {product.packContents} · Style ID: {product.styleCode}
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">
                Care Instructions
              </h3>
              <ul className="mt-2 space-y-2 text-sm text-[var(--foreground)] list-disc pl-5">
                {product.care.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'shipping' && (
          <div
            role="tabpanel"
            id="panel-shipping"
            aria-labelledby="tab-shipping"
            className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm"
          >
            <div className="p-5 rounded-xl bg-[var(--surface)] border border-[var(--border)]">
              <h3 className="font-semibold text-[var(--foreground)]">Express Dispatch (Demo)</h3>
              <p className="mt-1.5 text-[var(--muted-foreground)] leading-relaxed">
                Demo orders ship within 24–48 business hours. Free delivery unlocked automatically above ₹1,499.
              </p>
            </div>
            <div className="p-5 rounded-xl bg-[var(--surface)] border border-[var(--border)]">
              <h3 className="font-semibold text-[var(--foreground)]">7-Day Easy Exchanges</h3>
              <p className="mt-1.5 text-[var(--muted-foreground)] leading-relaxed">
                Need a different age size? Unworn items with tags attached qualify for instant demo size swaps.
              </p>
            </div>
            <div className="p-5 rounded-xl bg-[var(--surface)] border border-[var(--border)]">
              <h3 className="font-semibold text-[var(--foreground)]">Refunds Policy</h3>
              <p className="mt-1.5 text-[var(--muted-foreground)] leading-relaxed">
                Original-mode refunds are simulated in this frontend replica with zero real payment processing.
              </p>
            </div>
          </div>
        )}

        {activeTab === 'size-guide' && (
          <div
            role="tabpanel"
            id="panel-size-guide"
            aria-labelledby="tab-size-guide"
            className="overflow-x-auto"
          >
            <table className="w-full max-w-2xl text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[var(--border)] text-xs uppercase tracking-wider text-[var(--muted-foreground)]">
                  <th className="py-3 pr-4 font-semibold">Age Group</th>
                  <th className="py-3 pr-4 font-semibold">Child Height</th>
                  <th className="py-3 pr-4 font-semibold">Chest</th>
                  <th className="py-3 font-semibold">Waist</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)] tabular-nums">
                {SIZE_GUIDE_ROWS.map((row) => (
                  <tr key={row.age}>
                    <td className="py-3 pr-4 font-medium text-[var(--foreground)]">{row.age}</td>
                    <td className="py-3 pr-4 text-[var(--muted-foreground)]">{row.height}</td>
                    <td className="py-3 pr-4 text-[var(--muted-foreground)]">{row.chest}</td>
                    <td className="py-3 text-[var(--muted-foreground)]">{row.waist}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}

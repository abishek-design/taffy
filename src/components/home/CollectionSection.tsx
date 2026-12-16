import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import type { Product } from '../../types/store';
import { ProductGrid } from '../common/ProductGrid';
import { SectionHeading } from '../common/SectionHeading';

interface CollectionSectionProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaTo?: string;
  products: Product[];
  align?: 'left' | 'center';
  uppercaseTitle?: boolean;
  surface?: 'white' | 'tint';
}

export function CollectionSection({
  eyebrow,
  title,
  subtitle,
  ctaLabel,
  ctaTo,
  products,
  align = 'center',
  uppercaseTitle = false,
  surface = 'white',
}: CollectionSectionProps) {
  const [startIndex, setStartIndex] = useState(0);
  const canScroll = products.length > 4;

  const visibleProducts = canScroll
    ? [0, 1, 2, 3].map((offset) => products[(startIndex + offset) % products.length])
    : products;

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + products.length) % products.length);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % products.length);
  };

  return (
    <section
      className={
        surface === 'tint'
          ? 'py-10 sm:py-14 bg-[var(--surface)] border-y border-[var(--border)]'
          : 'py-10 sm:py-14 bg-white'
      }
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          subtitle={subtitle}
          ctaLabel={ctaLabel}
          ctaTo={ctaTo}
          align={align}
          uppercaseTitle={uppercaseTitle}
        />

        <div className="relative">
          {canScroll && (
            <button
              type="button"
              onClick={handlePrev}
              aria-label={`Previous items in ${title}`}
              className="hidden lg:flex absolute -left-3 top-[38%] -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white border border-neutral-200 shadow-sm items-center justify-center text-neutral-800 hover:border-black hover:text-black transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
          )}

          <ProductGrid products={visibleProducts} columns={4} />

          {canScroll && (
            <button
              type="button"
              onClick={handleNext}
              aria-label={`Next items in ${title}`}
              className="hidden lg:flex absolute -right-3 top-[38%] -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white border border-neutral-200 shadow-sm items-center justify-center text-neutral-800 hover:border-black hover:text-black transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

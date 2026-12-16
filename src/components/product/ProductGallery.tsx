import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ProductMedia } from '../../types/store';
import { GarmentVisual } from '../common/GarmentVisual';

interface ProductGalleryProps {
  images: ProductMedia[];
  productTitle: string;
}

export function ProductGallery({ images, productTitle }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [productTitle]);

  const total = Math.max(1, images.length);
  const currentMedia = images[activeIndex] ?? images[0];

  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % total);

  return (
    <div className="space-y-4">
      <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-[var(--surface)] border border-[var(--border)]">
        <GarmentVisual media={currentMedia} title={productTitle} priority />

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous product image"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 border border-[var(--border)] flex items-center justify-center hover:bg-white cursor-pointer shadow-xs"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next product image"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 border border-[var(--border)] flex items-center justify-center hover:bg-white cursor-pointer shadow-xs"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </>
        )}

        <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-white/95 border border-[var(--border)] text-xs font-medium text-[var(--foreground)] tabular-nums">
          {activeIndex + 1} / {total}
        </div>
      </div>

      {images.length > 1 && (
        <div className="grid grid-cols-4 sm:grid-cols-5 gap-3" role="list" aria-label="Product gallery thumbnails">
          {images.map((media, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={media.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`View image ${index + 1}: ${media.label}`}
                aria-pressed={isActive}
                className={`aspect-[3/4] rounded-xl overflow-hidden border-2 transition-colors cursor-pointer bg-[var(--surface)] ${
                  isActive
                    ? 'border-[var(--foreground)]'
                    : 'border-[var(--border)] hover:border-neutral-400'
                }`}
              >
                <GarmentVisual media={media} title={media.label} />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

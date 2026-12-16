import { Star } from 'lucide-react';

interface RatingStarsProps {
  rating: number;
  reviewCount?: number;
  size?: 'sm' | 'md';
  tone?: 'accent' | 'berry';
  showLabel?: boolean;
}

export function RatingStars({
  rating,
  reviewCount,
  size = 'sm',
  tone = 'accent',
  showLabel = true,
}: RatingStarsProps) {
  const iconSize = size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4';
  const rounded = Math.round(rating);
  const activeColor =
    tone === 'berry'
      ? 'fill-[#E11D48] text-[#E11D48]'
      : 'fill-[var(--accent)] text-[var(--accent)]';

  return (
    <div className="inline-flex items-center gap-1.5">
      <div className="inline-flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
        {[1, 2, 3, 4, 5].map((index) => (
          <Star
            key={index}
            className={`${iconSize} ${
              index <= rounded ? activeColor : 'fill-transparent text-neutral-300'
            }`}
            aria-hidden="true"
          />
        ))}
      </div>
      {showLabel && (
        <span className="text-xs font-medium text-[var(--foreground)] tabular-nums">
          {rating.toFixed(1)}
        </span>
      )}
      {reviewCount !== undefined && (
        <span className="text-xs text-[var(--muted-foreground)] tabular-nums">
          ({reviewCount})
        </span>
      )}
    </div>
  );
}

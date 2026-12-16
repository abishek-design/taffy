import { CUSTOMER_REVIEWS } from '../../data/reviews';
import type { Product } from '../../types/store';
import { RatingStars } from '../common/RatingStars';

const RATING_BREAKDOWN = [
  { stars: 5, percent: 84 },
  { stars: 4, percent: 12 },
  { stars: 3, percent: 3 },
  { stars: 2, percent: 1 },
  { stars: 1, percent: 0 },
];

export function ProductReviews({ product }: { product: Product }) {
  const matching = CUSTOMER_REVIEWS.filter((r) => r.productId === product.id);
  const displayReviews = matching.length > 0 ? matching : CUSTOMER_REVIEWS.slice(0, 2);

  return (
    <section
      id="product-reviews"
      className="mt-12 pt-10 border-t border-[var(--border)]"
      aria-label="Product reviews"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 space-y-4">
          <p className="text-xs font-medium uppercase tracking-wider text-[var(--primary)]">
            Demo Review Summary
          </p>
          <h2 className="font-display text-2xl font-semibold text-[var(--foreground)]">
            Customer Reviews
          </h2>
          <RatingStars rating={product.rating} reviewCount={product.reviewCount} size="md" />

          <div className="space-y-2 pt-2">
            {RATING_BREAKDOWN.map((row) => (
              <div key={row.stars} className="flex items-center gap-3 text-xs tabular-nums">
                <span className="w-8 font-medium text-[var(--foreground)]">{row.stars} ★</span>
                <div className="flex-1 h-2 rounded-full bg-[var(--surface-elevated)] overflow-hidden">
                  <div
                    className="h-full bg-[var(--accent)] rounded-full"
                    style={{ width: `${row.percent}%` }}
                  />
                </div>
                <span className="w-9 text-right text-[var(--muted-foreground)]">
                  {row.percent}%
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {displayReviews.map((review) => (
            <article
              key={review.id}
              className="p-5 rounded-xl bg-[var(--surface)] border border-[var(--border)] flex flex-col justify-between"
            >
              <div>
                <RatingStars rating={review.rating} />
                <h3 className="mt-2.5 text-sm font-semibold text-[var(--foreground)]">
                  {review.title}
                </h3>
                <p className="mt-1.5 text-sm text-[var(--muted-foreground)] leading-relaxed">
                  &ldquo;{review.comment}&rdquo;
                </p>
              </div>
              <p className="mt-4 pt-3 border-t border-[var(--border)] text-xs text-[var(--muted-foreground)]">
                {review.author} · {review.city} · {review.date}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

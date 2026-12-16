import { BadgeCheck, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CUSTOMER_REVIEWS } from '../../data/reviews';
import { GarmentVisual } from '../common/GarmentVisual';
import { RatingStars } from '../common/RatingStars';

export function ReviewsCarousel() {
  const [startIndex, setStartIndex] = useState(0);
  const total = CUSTOMER_REVIEWS.length;

  const visibleReviews = [
    CUSTOMER_REVIEWS[startIndex % total],
    CUSTOMER_REVIEWS[(startIndex + 1) % total],
    CUSTOMER_REVIEWS[(startIndex + 2) % total],
  ];

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % total);
  };

  return (
    <section className="py-12 sm:py-16 bg-white" aria-label="Customer reviews">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-10">
          <h2 className="font-display text-2xl sm:text-[2.25rem] font-normal tracking-tight text-neutral-900">
            Let customers speak for us
          </h2>
          <div className="mt-3">
            <RatingStars rating={5} size="md" tone="berry" showLabel={false} />
          </div>
          <p className="mt-1.5 inline-flex items-center gap-1 text-xs text-neutral-600">
            <span>from 2032 demo reviews</span>
            <BadgeCheck className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 max-w-5xl mx-auto">
          {visibleReviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col items-center text-center px-2"
            >
              <RatingStars rating={review.rating} size="sm" tone="berry" showLabel={false} />

              <h3 className="mt-3 text-sm font-semibold text-neutral-900">
                {review.title}
              </h3>

              <p className="mt-1.5 text-xs sm:text-[13px] text-neutral-700 leading-relaxed max-w-xs">
                {review.comment}
              </p>

              <p className="mt-4 text-xs italic text-neutral-500">
                {review.author}
              </p>

              <Link
                to={`/products/${review.productSlug}`}
                className="mt-3 w-11 h-14 overflow-hidden bg-neutral-100 block hover:opacity-85 transition-opacity focus-visible:outline-2 focus-visible:outline-black"
                aria-label={`View reviewed product: ${review.productTitle}`}
              >
                <GarmentVisual media={review.media} title={review.productTitle} />
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-center gap-6">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous customer reviews"
            className="w-9 h-9 flex items-center justify-center text-neutral-400 hover:text-black cursor-pointer transition-colors"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next customer reviews"
            className="w-9 h-9 flex items-center justify-center text-neutral-400 hover:text-black cursor-pointer transition-colors"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}

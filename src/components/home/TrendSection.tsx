import { Link } from 'react-router-dom';
import { TREND_TILES } from '../../data/navigation';
import { SectionHeading } from '../common/SectionHeading';

export function TrendSection() {
  return (
    <section className="py-10 sm:py-14 bg-white" aria-label="Trend collections">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="See What's Trending!" align="center" />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {TREND_TILES.map((trend) => (
            <Link
              key={trend.title}
              to={trend.to}
              className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-neutral-100">
                <img
                  src={trend.image}
                  alt={trend.title}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-black/15"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-5 px-4 text-center">
                  <span className="inline-block font-display text-xl sm:text-2xl font-extrabold uppercase tracking-wide text-white drop-shadow-sm">
                    {trend.overlayTop}
                  </span>
                  {trend.overlayBottom && (
                    <span className="block font-display text-lg sm:text-xl italic font-semibold text-white/95 -mt-1 drop-shadow-sm">
                      {trend.overlayBottom}
                    </span>
                  )}
                </div>
              </div>
              <p className="mt-2.5 text-center text-[11px] font-medium uppercase tracking-[0.12em] text-neutral-800 group-hover:text-black">
                {trend.title}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Link } from 'react-router-dom';
import { OCCASION_TILES } from '../../data/navigation';
import { SectionHeading } from '../common/SectionHeading';

export function OccasionSection() {
  return (
    <section className="py-10 sm:py-14 bg-white" aria-label="Occasion shopping">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Wardrobe Goal 24/7"
          subtitle="For all occasions of your little ones"
          align="center"
        />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {OCCASION_TILES.map((item) => (
            <Link
              key={item.caption}
              to={item.to}
              className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-neutral-100">
                <img
                  src={item.image}
                  alt={item.caption}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-5 px-4 text-center">
                  <span className="font-display text-lg sm:text-2xl font-extrabold tracking-tight text-white drop-shadow-sm">
                    {item.overlayText}
                  </span>
                </div>
              </div>
              <p className="mt-2.5 text-center text-[11px] font-medium uppercase tracking-[0.12em] text-neutral-800 group-hover:text-black">
                {item.caption}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

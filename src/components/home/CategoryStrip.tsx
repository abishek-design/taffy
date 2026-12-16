import { Link } from 'react-router-dom';
import { CATEGORY_STRIP_TILES, type CategoryTileItem } from '../../data/navigation';

interface CategoryStripProps {
  tiles?: CategoryTileItem[];
  compact?: boolean;
}

export function CategoryStrip({
  tiles = CATEGORY_STRIP_TILES,
  compact = false,
}: CategoryStripProps) {
  return (
    <section
      className={compact ? 'bg-white' : 'py-10 sm:py-14 bg-white'}
      aria-label="Shop by category strip"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {tiles.map((tile) => (
            <Link
              key={tile.caption + tile.overlayTitle}
              to={tile.to}
              className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
            >
              <div
                className="relative aspect-[3/4] w-full overflow-hidden"
                style={{ backgroundColor: tile.bgTone }}
              >
                <img
                  src={tile.image}
                  alt={tile.caption}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-black/22 group-hover:bg-black/30 transition-colors"
                  aria-hidden="true"
                />
                <div className="absolute inset-0 flex items-center justify-center p-3">
                  <span className="font-display text-2xl xl:text-[1.75rem] font-extrabold uppercase tracking-tight text-white text-center leading-none drop-shadow-sm">
                    {tile.overlayTitle}
                  </span>
                </div>
              </div>
              <p className="mt-2.5 text-center text-[11px] font-medium uppercase tracking-[0.12em] text-neutral-800 group-hover:text-black">
                {tile.caption}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

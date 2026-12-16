import { Link } from 'react-router-dom';

const MARQUEE_PHRASES = [
  { text: 'Too cool for school', dark: false },
  { text: 'Too cool for school', dark: true },
  { text: 'Too cool for school', dark: false },
  { text: 'Too cool for school', dark: true },
  { text: 'Too cool for school', dark: false },
  { text: 'Too cool for school', dark: true },
];

export function CoolForSchoolMarqueeBanner() {
  return (
    <section className="py-6 sm:py-8 bg-white" aria-label="Too cool for school editorial">
      <div className="w-full overflow-hidden border-y border-neutral-100 py-3.5 bg-white">
        <div className="announcement-track items-center gap-12 whitespace-nowrap">
          {[...MARQUEE_PHRASES, ...MARQUEE_PHRASES].map((item, idx) => (
            <span
              key={idx}
              className={`font-display text-2xl sm:text-3xl font-normal tracking-tight px-4 ${
                item.dark ? 'text-neutral-900' : 'text-neutral-300'
              }`}
            >
              {item.text}
            </span>
          ))}
        </div>
      </div>

      <Link
        to="/collections/y2k-retro"
        className="group block relative w-full bg-[#EDEDED] overflow-hidden focus-visible:outline-2 focus-visible:outline-black"
        aria-label="Explore Too Cool for School Y2K Retro Collection"
      >
        <div className="max-w-[1440px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4 px-4 sm:px-8 py-6 sm:py-8">
          <div className="aspect-[3/4] overflow-hidden bg-white">
            <img
              src="/src/assets/images/product_y2k_coord_set_1797228435736.jpg"
              alt="Y2K retro graphic knit and wide-leg cargo look"
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div className="aspect-[3/4] overflow-hidden bg-white">
            <img
              src="/src/assets/images/product_rose_party_dress_1797228435131.jpg"
              alt="Cobalt sculpted rose A-line dress"
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div className="aspect-[3/4] overflow-hidden bg-white">
            <img
              src="/src/assets/images/product_boys_varsity_jacket_1797228435835.jpg"
              alt="Boys varsity bomber street look"
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div className="aspect-[3/4] overflow-hidden bg-white">
            <img
              src="/src/assets/images/product_floral_jumpsuit_1797228437383.jpg"
              alt="Botanical cotton jumpsuit editorial"
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        </div>

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-black/10 px-4 text-center">
          <p className="font-display text-3xl sm:text-5xl font-serif italic font-semibold text-white tracking-tight drop-shadow-md">
            Fresh Kid Rules
          </p>
          <span className="mt-2 text-[11px] font-semibold uppercase tracking-[0.22em] bg-white/90 text-neutral-900 px-3.5 py-1">
            Shop Y2K &amp; Street Fits
          </span>
        </div>
      </Link>
    </section>
  );
}

export function CoolForSchoolSplitBanner() {
  return (
    <section className="py-6 sm:py-8 bg-white" aria-label="Too Cool for School spotlight">
      <Link
        to="/collections/stand-out"
        className="group block w-full bg-[#111315] text-white overflow-hidden focus-visible:outline-2 focus-visible:outline-black"
        aria-label="Shop Too Cool for School Stand Out Trends"
      >
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-12 items-center">
          <div className="md:col-span-5 aspect-[4/3] md:aspect-[4/4] max-h-[380px] w-full overflow-hidden bg-neutral-100">
            <img
              src="/src/assets/images/hero_main_character_1797228435089.jpg"
              alt="Kids styled in statement jackets and layered looks"
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div className="md:col-span-7 px-6 sm:px-12 py-10 sm:py-14 flex flex-col items-center md:items-start text-center md:text-left">
            <h3 className="font-display text-3xl sm:text-5xl font-serif italic font-semibold tracking-tight leading-tight text-white">
              Too Cool
              <br />
              for School
            </h3>
            <p className="mt-3 text-xs sm:text-sm uppercase tracking-[0.2em] text-neutral-300">
              FOR KIDS WHO MAKE THE RULES!
            </p>
            <span className="mt-6 inline-block text-[11px] font-semibold uppercase tracking-[0.18em] border border-white/70 px-5 py-2 text-white group-hover:bg-white group-hover:text-black transition-colors">
              TRENDS
            </span>
          </div>
        </div>
      </Link>
    </section>
  );
}

import { Link } from 'react-router-dom';
import { HERO_CAMPAIGN_IMAGE } from '../../data/products';

export function HeroSection() {
  return (
    <section className="w-full bg-white" aria-label="Campaign hero">
      <h1 className="sr-only">
        taffykids — Stylish Kids Wear for Girls and Boys
      </h1>
      <Link
        to="/collections/new-arrivals-club"
        aria-label="Shop Main Character Fits New Arrivals"
        className="group block relative w-full h-[300px] sm:h-[440px] lg:h-[580px] overflow-hidden bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
      >
        <img
          src={HERO_CAMPAIGN_IMAGE}
          alt="Kids styled in pastel knits, pleated skirts, varsity jackets, and denim for Taffykids Main Character Fits"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.015]"
        />
      </Link>
    </section>
  );
}

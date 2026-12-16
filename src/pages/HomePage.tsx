import { useMemo } from 'react';
import { CategoryTiles } from '../components/home/CategoryTiles';
import { CollectionSection } from '../components/home/CollectionSection';
import {
  CoolForSchoolMarqueeBanner,
  CoolForSchoolSplitBanner,
} from '../components/home/CoolForSchoolBanner';
import { HeroSection } from '../components/home/HeroSection';
import { OccasionSection } from '../components/home/OccasionSection';
import { ReviewsCarousel } from '../components/home/ReviewsCarousel';
import { TaffylandBanner } from '../components/home/TaffylandBanner';
import { TrendSection } from '../components/home/TrendSection';
import { TrustBar } from '../components/home/TrustBar';
import { PRODUCTS } from '../data/products';

export function HomePage() {
  const newArrivals = useMemo(
    () => PRODUCTS.filter((p) => p.isNewArrival).slice(0, 8),
    []
  );

  const storeExclusives = useMemo(
    () => PRODUCTS.filter((p) => p.isOfferExclusive).slice(0, 8),
    []
  );

  const biggerDiscounts = useMemo(() => {
    const discounted = PRODUCTS.filter(
      (p) =>
        p.compareAtPrice !== null &&
        !storeExclusives.slice(0, 4).some((ex) => ex.id === p.id)
    );
    return (discounted.length >= 4 ? discounted : PRODUCTS).slice(0, 8);
  }, [storeExclusives]);

  return (
    <div className="bg-white">
      <HeroSection />

      <CollectionSection
        title="Main Character Fits."
        ctaLabel="Shop Latest"
        ctaTo="/collections/new-arrivals-club"
        products={newArrivals}
        align="center"
      />

      <CollectionSection
        title="Too Cool to Pay More"
        subtitle="Flat 40% Off — No Minimum Purchase!"
        ctaLabel="Shop Store Exclusives"
        ctaTo="/collections/store-exclusives"
        products={storeExclusives}
        align="center"
      />

      <CollectionSection
        title="BIG STYLE. BIGGER DISCOUNTS."
        products={biggerDiscounts}
        align="center"
        uppercaseTitle
      />

      <CategoryTiles />
      <CoolForSchoolMarqueeBanner />
      <TrendSection />
      <CoolForSchoolSplitBanner />
      <OccasionSection />
      <TrustBar />
      <ReviewsCarousel />
      <TaffylandBanner />
    </div>
  );
}

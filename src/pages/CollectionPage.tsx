import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { CollectionToolbar } from '../components/collection/CollectionToolbar';
import { FilterDrawer } from '../components/collection/FilterDrawer';
import { Button } from '../components/common/Button';
import { ProductGrid } from '../components/common/ProductGrid';
import { CategoryStrip } from '../components/home/CategoryStrip';
import { getCollectionBySlug } from '../data/collections';
import { HERO_CAMPAIGN_IMAGE, PRODUCTS } from '../data/products';
import { useProducts } from '../hooks/useProducts';
import type { FilterState, SortOption } from '../types/store';
import { countActiveFilters, DEFAULT_FILTERS, paginateProducts } from '../utils/catalog';
import { applyDocumentSeo } from '../utils/seo';

const PAGE_BATCH_SIZE = 8;

const BOYS_BANNER_IMAGE = '/src/assets/images/product_boys_varsity_jacket_1797228435835.jpg';
const BOYS_SIDE_IMAGE = '/src/assets/images/product_resort_linen_set_1797228437002.jpg';

export function CollectionPage() {
  const { slug } = useParams<{ slug: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();
  const showAllFromClear = Boolean(
    (location.state as { showAll?: boolean } | null)?.showAll
  );
  const collection = getCollectionBySlug(slug);
  const urlQuery = searchParams.get('q') ?? '';

  const [filters, setFilters] = useState<FilterState>(() => ({
    ...DEFAULT_FILTERS,
    inStockOnly: collection.slug === 'new-arrivals-club',
    searchQuery: urlQuery,
  }));
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [visibleCount, setVisibleCount] = useState(() =>
    showAllFromClear ? PRODUCTS.length : PAGE_BATCH_SIZE
  );
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    setFilters({
      ...DEFAULT_FILTERS,
      inStockOnly: slug === 'new-arrivals-club',
      searchQuery: urlQuery,
    });
    setSortBy('featured');
    setVisibleCount(showAllFromClear ? PRODUCTS.length : PAGE_BATCH_SIZE);
  }, [slug, urlQuery, showAllFromClear]);

  useEffect(() => {
    applyDocumentSeo({
      title: `${collection.title} | taffykids`,
      description: collection.subtitle,
    });
    return () => {
      applyDocumentSeo({});
    };
  }, [collection]);

  const { products, collectionProducts, allProducts } = useProducts(
    filters,
    sortBy,
    collection.predicate
  );
  const { items: visibleProducts, hasMore } = paginateProducts(products, visibleCount);
  const activeFilterCount = countActiveFilters(filters);

  const handleClearFilters = () => {
    setFilters(DEFAULT_FILTERS);
    setSortBy('featured');
    setVisibleCount(allProducts.length);
    if (slug !== 'all' || urlQuery) {
      navigate('/collections/all', { state: { showAll: true } });
    } else if (urlQuery) {
      setSearchParams({});
    }
  };

  const isBoysBanner = collection.slug === 'boys';
  const bannerTagline = isBoysBanner
    ? 'BOYS DESERVE BETTER THAN BORING TEES'
    : urlQuery
      ? `CURATED RESULTS FOR "${urlQuery.toUpperCase()}"`
      : collection.eyebrow.toUpperCase();

  const bannerHeading = isBoysBanner
    ? 'NEW ARRIVALS'
    : urlQuery
      ? 'SEARCH RESULTS'
      : collection.title.toUpperCase();

  return (
    <div>
      {/* Full-Width Edge-to-Edge Editorial Display Banner matching reference */}
      <section
        className="relative w-full overflow-hidden bg-gradient-to-r from-[#D7DADF] via-[#DFE2E6] to-[#C8CDD3] border-b border-neutral-200"
        aria-label="Collection banner"
      >
        {/* Top-left overlaid subtle Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="absolute top-3 left-4 sm:left-8 z-20 inline-flex items-center gap-2 text-[11px] text-white/95 drop-shadow-xs"
        >
          <Link to="/" className="underline underline-offset-4 hover:text-white">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link to="/collections/all" className="underline underline-offset-4 hover:text-white">
            Shop
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-medium text-white">
            {urlQuery ? `Search: ${urlQuery}` : collection.title}
          </span>
        </nav>

        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-center min-h-[260px] sm:min-h-[320px] lg:min-h-[340px]">
          {/* Left Campaign Photography */}
          <div className="lg:col-span-5 h-[220px] sm:h-[280px] lg:h-[340px] relative overflow-hidden">
            <img
              src={isBoysBanner ? BOYS_BANNER_IMAGE : HERO_CAMPAIGN_IMAGE}
              alt={collection.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
            <div
              className="hidden lg:block absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#D9DCE1] to-transparent pointer-events-none"
              aria-hidden="true"
            />
          </div>

          {/* Center Display Copy + Explore CTA */}
          <div className="lg:col-span-4 px-6 py-7 flex flex-col items-center text-center justify-center">
            <p className="text-xs sm:text-sm font-normal uppercase tracking-[0.16em] text-neutral-800 max-w-xs leading-relaxed">
              {bannerTagline}
            </p>
            <h1 className="mt-5 font-display text-2xl sm:text-3xl lg:text-[2.1rem] font-bold uppercase tracking-[0.06em] text-neutral-950 leading-tight">
              {bannerHeading}
            </h1>
            <p className="mt-1.5 text-xs font-medium uppercase tracking-[0.22em] text-neutral-800">
              ARE HERE
            </p>
            <Link
              to={isBoysBanner ? '/collections/new-arrivals-club' : '/collections/offers'}
              className="mt-6 inline-flex items-center justify-center border border-neutral-800 px-6 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-900 hover:bg-black hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-black"
            >
              EXPLORE NOW
            </Link>
          </div>

          {/* Right Accent Lookbook Strip (Desktop) */}
          <div className="hidden lg:block lg:col-span-3 h-[340px] relative overflow-hidden">
            <img
              src={isBoysBanner ? BOYS_SIDE_IMAGE : '/src/assets/images/product_y2k_coord_set_1797228435736.jpg'}
              alt={`${collection.title} highlight`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
            <div
              className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#D3D7DC] to-transparent pointer-events-none"
              aria-hidden="true"
            />
            <div className="absolute inset-x-4 bottom-8 text-right">
              <p className="text-[11px] font-medium text-white drop-shadow-sm">
                {collection.subtitle}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width 4-Column Collection Grid & Toolbar */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-8">
        <CollectionToolbar
          totalCount={products.length}
          collectionTotal={collectionProducts.length}
          activeFilterCount={activeFilterCount}
          filters={filters}
          sortBy={sortBy}
          onSortChange={setSortBy}
          onOpenFilters={() => setDrawerOpen(true)}
          onChangeFilters={setFilters}
          onClearFilters={handleClearFilters}
        />

        {visibleProducts.length === 0 ? (
          <div className="py-16 px-6 text-center bg-neutral-50 border border-neutral-200 space-y-4">
            <h2 className="font-display text-xl font-semibold text-neutral-900">
              No fits match your active filters
            </h2>
            <p className="text-sm text-neutral-600 max-w-md mx-auto">
              Try adjusting your age size, gender, or price range—or reset filters to view the full collection.
            </p>
            <Button variant="secondary" onClick={handleClearFilters}>
              Reset All Filters
            </Button>
          </div>
        ) : (
          <>
            <ProductGrid products={visibleProducts} columns={4} />

            {hasMore && (
              <div className="mt-12 text-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + 4)}
                  className="inline-flex items-center justify-center border border-neutral-300 bg-white px-12 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-800 hover:border-black hover:text-black transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-black"
                >
                  LOAD MORE
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Bottom 6-Tile Editorial Category Strip */}
      <CategoryStrip />

      <FilterDrawer
        isOpen={drawerOpen}
        filters={filters}
        collectionProducts={collectionProducts}
        onApply={setFilters}
        onClearAll={handleClearFilters}
        onClose={() => setDrawerOpen(false)}
      />
    </div>
  );
}

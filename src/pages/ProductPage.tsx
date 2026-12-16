import { ChevronRight } from 'lucide-react';
import { useEffect, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Button } from '../components/common/Button';
import { CollectionSection } from '../components/home/CollectionSection';
import { ProductGallery } from '../components/product/ProductGallery';
import { ProductInfo } from '../components/product/ProductInfo';
import { ProductReviews } from '../components/product/ProductReviews';
import { ProductTabs } from '../components/product/ProductTabs';
import { PRODUCTS } from '../data/products';
import { applyDocumentSeo, buildProductSeo } from '../utils/seo';

export function ProductPage() {
  const { slug } = useParams<{ slug: string }>();

  const product = useMemo(
    () => PRODUCTS.find((p) => p.slug === slug) ?? null,
    [slug]
  );

  useEffect(() => {
    if (!product) {
      applyDocumentSeo({});
      return;
    }
    const origin =
      typeof window !== 'undefined' ? window.location.origin : 'https://thetaffy.in';
    const seo = buildProductSeo(product, origin);
    applyDocumentSeo({
      title: seo.metaTitle,
      description: seo.metaDescription,
      keywords: seo.keywords,
      canonicalUrl: seo.canonicalUrl,
      jsonLd: seo.jsonLd,
    });
    return () => {
      applyDocumentSeo({});
    };
  }, [product]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return PRODUCTS.filter(
      (p) => p.id !== product.id && (p.gender === product.gender || p.trend === product.trend)
    ).slice(0, 4);
  }, [product]);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center space-y-4">
        <h1 className="font-display text-3xl font-bold text-[var(--foreground)]">
          Product Not Found
        </h1>
        <p className="text-sm text-[var(--muted-foreground)]">
          This item may have moved or is not in our current demo lookbook.
        </p>
        <Button variant="primary" to="/collections/new-arrivals-club">
          Browse New Arrivals
        </Button>
      </div>
    );
  }

  const genderRoute =
    product.gender === 'Boys' ? '/collections/boys' : '/collections/girls';

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-xs text-[var(--muted-foreground)] overflow-x-auto whitespace-nowrap">
          <Link to="/" className="hover:text-[var(--foreground)]">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <Link to={genderRoute} className="hover:text-[var(--foreground)]">
            {product.gender}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span className="text-[var(--foreground)] font-medium truncate">
            {product.title}
          </span>
        </nav>

        {/* Contiguous Gallery + Purchase Module */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <ProductGallery images={product.images} productTitle={product.title} />
          </div>
          <div className="lg:col-span-6">
            <ProductInfo
              product={product}
              onJumpToReviews={() => {
                document
                  .getElementById('product-reviews')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
            />
          </div>
        </div>

        <ProductTabs product={product} />
        <ProductReviews product={product} />
      </div>

      {relatedProducts.length > 0 && (
        <CollectionSection
          eyebrow="Complete the Wardrobe"
          title="You May Also Love"
          ctaLabel="View All Fits"
          ctaTo="/collections/all"
          products={relatedProducts}
          surface="tint"
        />
      )}
    </>
  );
}

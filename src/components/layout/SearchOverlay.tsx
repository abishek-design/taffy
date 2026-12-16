import { ArrowRight, Globe, Search, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PRODUCTS } from '../../data/products';
import { formatRsDecimal, searchProducts } from '../../utils/catalog';
import { buildProductSeo } from '../../utils/seo';
import { GarmentVisual } from '../common/GarmentVisual';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const SEO_QUICK_TERMS = [
  'Rose Applique Dress',
  'Y2K Cargo',
  'Varsity Jacket',
  'Resort Set',
  'Floral Jumpsuit',
  'Boys',
];

export function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const hasQuery = query.trim().length > 0;
  const results = useMemo(() => searchProducts(PRODUCTS, query, 8), [query]);

  if (!isOpen) {
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    onClose();
    if (trimmed) {
      navigate(`/collections/all?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/collections/all');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Search Taffykids catalog"
    >
      <div
        className="fixed inset-0 bg-black/35"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className="relative w-full max-w-[440px] bg-white h-full flex flex-col shadow-2xl z-10">
        {/* Top Clean Input Header matching reference screenshot */}
        <form
          onSubmit={handleSubmit}
          className="px-6 py-4 border-b border-neutral-200 flex items-center gap-3 shrink-0"
        >
          <label htmlFor="store-search-input" className="sr-only">
            Search for anything
          </label>
          <input
            id="store-search-input"
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for anything"
            className="flex-1 bg-transparent text-sm text-neutral-900 placeholder:text-neutral-500 focus:outline-none"
          />
          {hasQuery && (
            <button
              type="submit"
              aria-label="Search catalog"
              className="w-8 h-8 flex items-center justify-center rounded-md text-neutral-600 hover:bg-neutral-100 hover:text-black cursor-pointer"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-8 h-8 -mr-1 flex items-center justify-center rounded-md text-neutral-800 hover:bg-neutral-100 hover:text-black cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </form>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {/* Quick SEO Keyword Chips when empty */}
          {!hasQuery ? (
            <div className="space-y-6">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-500 mb-3">
                  Popular Product Searches
                </p>
                <div className="flex flex-wrap gap-2">
                  {SEO_QUICK_TERMS.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setQuery(term)}
                      className="px-3 py-1.5 border border-neutral-200 hover:border-black text-xs text-neutral-700 hover:text-black transition-colors cursor-pointer"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-500 mb-3">
                  Featured Indexed Products
                </p>
                <div className="divide-y divide-neutral-100">
                  {results.slice(0, 4).map((product) => {
                    const seo = buildProductSeo(product);
                    return (
                      <Link
                        key={product.id}
                        to={seo.canonicalPath}
                        onClick={onClose}
                        className="py-3.5 flex items-start gap-3.5 group"
                      >
                        <div className="w-14 h-[74px] bg-neutral-100 shrink-0 overflow-hidden">
                          <GarmentVisual media={product.images[0]} title={product.title} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-medium text-neutral-900 group-hover:underline line-clamp-2">
                            {product.title}
                          </p>
                          <p className="mt-1 text-xs text-neutral-700 tabular-nums">
                            {formatRsDecimal(product.price)}
                          </p>
                          <p className="mt-1 text-[10px] text-neutral-500 truncate inline-flex items-center gap-1 max-w-full">
                            <Globe className="w-3 h-3 shrink-0" aria-hidden="true" />
                            <span className="truncate">{seo.canonicalPath}</span>
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="py-12 text-center space-y-2">
              <p className="text-sm font-medium text-neutral-900">
                No products matched &ldquo;{query}&rdquo;.
              </p>
              <p className="text-xs text-neutral-500">
                Try searching by outfit style, occasion, trend, or SKU code (e.g. TK-DRS-001).
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-neutral-500">
                  {results.length} {results.length === 1 ? 'RESULT' : 'RESULTS'}
                </p>
                <Link
                  to={`/collections/all?q=${encodeURIComponent(query.trim())}`}
                  onClick={onClose}
                  className="inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-[0.08em] text-neutral-900 hover:underline"
                >
                  <span>View all</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="divide-y divide-neutral-100">
                {results.map((product) => {
                  const seo = buildProductSeo(product);
                  return (
                    <Link
                      key={product.id}
                      to={seo.canonicalPath}
                      onClick={onClose}
                      className="py-4 flex items-start gap-3.5 group block"
                    >
                      <div className="w-16 h-20 bg-neutral-100 shrink-0 overflow-hidden">
                        <GarmentVisual media={product.images[0]} title={product.title} />
                      </div>
                      <div className="min-w-0 flex-1 space-y-1">
                        <p className="text-[11px] text-neutral-500">
                          {product.brand} · SKU {product.styleCode}
                        </p>
                        <p className="text-xs sm:text-[13px] font-medium text-neutral-900 group-hover:underline leading-snug">
                          {product.title}
                        </p>
                        <p className="text-xs font-medium text-neutral-900 tabular-nums">
                          {formatRsDecimal(product.price)}
                        </p>
                        <div className="pt-1 border-t border-neutral-100 space-y-0.5">
                          <p className="text-[10px] font-medium text-emerald-700 truncate">
                            {seo.metaTitle}
                          </p>
                          <p className="text-[10px] text-neutral-500 line-clamp-2 leading-relaxed">
                            {seo.metaDescription}
                          </p>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}

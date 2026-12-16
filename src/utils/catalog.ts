import type {
  CollectionFilterPredicate,
  FilterState,
  Product,
  SortOption,
} from '../types/store';

export const DEFAULT_FILTERS: FilterState = {
  inStockOnly: false,
  genders: [],
  ageGroups: [],
  categories: [],
  minPrice: null,
  maxPrice: null,
  searchQuery: '',
};

export function matchesCollectionPredicate(
  product: Product,
  predicate?: CollectionFilterPredicate
): boolean {
  if (!predicate) {
    return true;
  }
  if (predicate.gender && product.gender !== predicate.gender && product.gender !== 'Unisex') {
    return false;
  }
  if (predicate.category && product.category !== predicate.category) {
    return false;
  }
  if (predicate.categories && !predicate.categories.includes(product.category)) {
    return false;
  }
  if (predicate.trend && product.trend !== predicate.trend) {
    return false;
  }
  if (predicate.occasion && product.occasion !== predicate.occasion) {
    return false;
  }
  if (predicate.ageGroup && !product.ageGroups.includes(predicate.ageGroup)) {
    return false;
  }
  if (predicate.isNewArrival && !product.isNewArrival) {
    return false;
  }
  if (predicate.isOffer && !product.compareAtPrice && !product.discountLabel) {
    return false;
  }
  if (predicate.isStoreExclusive && !product.isOfferExclusive) {
    return false;
  }
  return true;
}

export function filterProducts(
  products: Product[],
  filters: FilterState,
  predicate?: CollectionFilterPredicate
): Product[] {
  const query = filters.searchQuery.trim().toLowerCase();

  return products.filter((product) => {
    if (!matchesCollectionPredicate(product, predicate)) {
      return false;
    }
    if (filters.inStockOnly && !product.inStock) {
      return false;
    }
    if (
      filters.genders.length > 0 &&
      !filters.genders.includes(product.gender) &&
      product.gender !== 'Unisex'
    ) {
      return false;
    }
    if (
      filters.ageGroups.length > 0 &&
      !filters.ageGroups.some((age) => product.ageGroups.includes(age))
    ) {
      return false;
    }
    if (
      filters.categories.length > 0 &&
      !filters.categories.includes(product.category)
    ) {
      return false;
    }
    if (filters.minPrice !== null && product.price < filters.minPrice) {
      return false;
    }
    if (filters.maxPrice !== null && product.price > filters.maxPrice) {
      return false;
    }
    if (query.length > 0) {
      const searchable = `${product.title} ${product.category} ${product.gender} ${product.occasion} ${product.trend} ${product.brand}`.toLowerCase();
      if (!searchable.includes(query)) {
        return false;
      }
    }
    return true;
  });
}

export function sortProducts(products: Product[], sortBy: SortOption): Product[] {
  const copy = [...products];
  switch (sortBy) {
    case 'price-asc':
      return copy.sort((a, b) => a.price - b.price || a.featuredRank - b.featuredRank);
    case 'price-desc':
      return copy.sort((a, b) => b.price - a.price || a.featuredRank - b.featuredRank);
    case 'newest':
      return copy.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime() ||
          a.featuredRank - b.featuredRank
      );
    case 'featured':
    default:
      return copy.sort((a, b) => a.featuredRank - b.featuredRank);
  }
}

export function searchProducts(products: Product[], query: string, limit = 8): Product[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return products.slice(0, limit);
  }
  return products
    .filter((product) => {
      const haystack = `${product.title} ${product.category} ${product.occasion} ${product.trend} ${product.gender} ${product.slug} ${product.styleCode} ${product.material} ${product.description}`.toLowerCase();
      return haystack.includes(normalized);
    })
    .slice(0, limit);
}

export function paginateProducts(
  products: Product[],
  visibleCount: number
): { items: Product[]; hasMore: boolean; remaining: number } {
  const safeCount = Math.max(0, visibleCount);
  const items = products.slice(0, safeCount);
  const remaining = Math.max(0, products.length - items.length);
  return {
    items,
    hasMore: remaining > 0,
    remaining,
  };
}

export function countActiveFilters(filters: FilterState): number {
  let count = 0;
  if (filters.inStockOnly) count += 1;
  count += filters.genders.length;
  count += filters.ageGroups.length;
  count += filters.categories.length;
  if (filters.minPrice !== null) count += 1;
  if (filters.maxPrice !== null) count += 1;
  if (filters.searchQuery.trim().length > 0) count += 1;
  return count;
}

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function formatRsDecimal(amount: number): string {
  return `Rs. ${amount.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

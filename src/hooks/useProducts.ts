import { useMemo } from 'react';
import { PRODUCTS, PRODUCTS_BY_ID } from '../data/products';
import type { CollectionFilterPredicate, FilterState, SortOption } from '../types/store';
import { filterProducts, matchesCollectionPredicate, sortProducts } from '../utils/catalog';

export function useProducts(
  filters?: FilterState,
  sortBy: SortOption = 'featured',
  predicate?: CollectionFilterPredicate
) {
  const collectionProducts = useMemo(
    () => PRODUCTS.filter((product) => matchesCollectionPredicate(product, predicate)),
    [predicate]
  );

  const filteredAndSorted = useMemo(() => {
    if (!filters) {
      return sortProducts(collectionProducts, sortBy);
    }
    const filtered = filterProducts(collectionProducts, filters);
    return sortProducts(filtered, sortBy);
  }, [collectionProducts, filters, sortBy]);

  return {
    allProducts: PRODUCTS,
    productsById: PRODUCTS_BY_ID,
    collectionProducts,
    products: filteredAndSorted,
  };
}

import test from 'node:test';
import assert from 'node:assert/strict';
import type { Product } from '../types/store';
import {
  DEFAULT_FILTERS,
  filterProducts,
  paginateProducts,
  searchProducts,
  sortProducts,
} from './catalog';
import { buildProductSeo } from './seo';

const sampleProducts: Product[] = [
  {
    id: 'p1',
    slug: 'rose-dress',
    brand: 'taffykids',
    title: 'Rose Applique Party Dress',
    price: 1499,
    compareAtPrice: 2499,
    discountLabel: '40% Off',
    gender: 'Girls',
    ageGroups: ['2-3 Years', '3-4 Years'],
    category: 'Dresses',
    occasion: 'Birthday',
    trend: 'Floral Fantasy',
    inStock: true,
    isNewArrival: true,
    featuredRank: 1,
    createdAt: '2026-12-10',
    images: [],
    description: 'Blue party dress',
    material: 'Cotton Knit',
    care: ['Gentle wash'],
    packContents: '1 Dress',
    styleCode: 'TK-001',
    rating: 4.8,
    reviewCount: 24,
  },
  {
    id: 'p2',
    slug: 'varsity-jacket',
    brand: 'taffykids',
    title: 'Cobalt Varsity Bomber Jacket',
    price: 1899,
    compareAtPrice: null,
    gender: 'Boys',
    ageGroups: ['5-6 Years', '7-8 Years'],
    category: 'Outer Jackets',
    occasion: 'Stand Out',
    trend: 'Y2K Retro',
    inStock: true,
    isNewArrival: true,
    featuredRank: 2,
    createdAt: '2026-12-12',
    images: [],
    description: 'Varsity jacket',
    material: 'Fleece Blend',
    care: ['Cold wash'],
    packContents: '1 Jacket',
    styleCode: 'TK-002',
    rating: 4.7,
    reviewCount: 18,
  },
  {
    id: 'p3',
    slug: 'resort-set',
    brand: 'taffykids',
    title: 'Striped Resort Linen Set',
    price: 1199,
    compareAtPrice: 1999,
    gender: 'Unisex',
    ageGroups: ['3-4 Years', '5-6 Years'],
    category: 'Co-ord Sets',
    occasion: 'Holiday',
    trend: 'Resort Ready',
    inStock: false,
    isNewArrival: false,
    featuredRank: 3,
    createdAt: '2026-11-28',
    images: [],
    description: 'Resort set',
    material: 'Cotton Linen',
    care: ['Hand wash'],
    packContents: '1 Shirt, 1 Short',
    styleCode: 'TK-003',
    rating: 4.9,
    reviewCount: 31,
  },
];

test('filterProducts filters by stock, gender, age group, and price together', () => {
  const filtered = filterProducts(sampleProducts, {
    ...DEFAULT_FILTERS,
    inStockOnly: true,
    genders: ['Girls'],
    ageGroups: ['3-4 Years'],
    minPrice: 1000,
    maxPrice: 1600,
  });
  assert.equal(filtered.length, 1);
  assert.equal(filtered[0].id, 'p1');
});

test('filterProducts matches Unisex products inside Girls or Boys gender filters', () => {
  const filtered = filterProducts(sampleProducts, {
    ...DEFAULT_FILTERS,
    genders: ['Boys'],
  });
  assert.deepEqual(
    filtered.map((p) => p.id),
    ['p2', 'p3']
  );
});

test('sortProducts orders by price-asc, price-desc, and newest', () => {
  const asc = sortProducts(sampleProducts, 'price-asc');
  assert.deepEqual(asc.map((p) => p.id), ['p3', 'p1', 'p2']);

  const desc = sortProducts(sampleProducts, 'price-desc');
  assert.deepEqual(desc.map((p) => p.id), ['p2', 'p1', 'p3']);

  const newest = sortProducts(sampleProducts, 'newest');
  assert.deepEqual(newest.map((p) => p.id), ['p2', 'p1', 'p3']);
});

test('searchProducts matches by title, category, slug, and styleCode', () => {
  assert.equal(searchProducts(sampleProducts, 'varsity').length, 1);
  assert.equal(searchProducts(sampleProducts, 'Dresses')[0].id, 'p1');
  assert.equal(searchProducts(sampleProducts, 'TK-003')[0].id, 'p3');
});

test('paginateProducts returns visible batch and remaining count', () => {
  const page1 = paginateProducts(sampleProducts, 2);
  assert.equal(page1.items.length, 2);
  assert.equal(page1.hasMore, true);
  assert.equal(page1.remaining, 1);
});

test('buildProductSeo generates branded title, canonical URL, and Schema.org Product JSON-LD', () => {
  const seo = buildProductSeo(sampleProducts[0], 'https://thetaffy.in');
  assert.equal(seo.canonicalUrl, 'https://thetaffy.in/products/rose-dress');
  assert.match(seo.metaTitle, /Rose Applique Party Dress/);
  assert.equal(seo.jsonLd['@type'], 'Product');
  assert.equal(seo.jsonLd.sku, 'TK-001');
});

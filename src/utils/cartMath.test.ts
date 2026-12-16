import test from 'node:test';
import assert from 'node:assert/strict';
import type { Product } from '../types/store';
import { calculateCartPricing, clampQuantity } from './cartMath';

const productsById: Record<string, Product> = {
  a: {
    id: 'a',
    slug: 'a',
    brand: 'taffykids',
    title: 'Item A',
    price: 1000,
    compareAtPrice: 1400,
    gender: 'Girls',
    ageGroups: ['3-4 Years'],
    category: 'Dresses',
    occasion: 'Birthday',
    trend: 'Floral Fantasy',
    inStock: true,
    isNewArrival: true,
    featuredRank: 1,
    createdAt: '2026-12-01',
    images: [],
    description: '',
    material: '',
    care: [],
    packContents: '',
    styleCode: 'A1',
    rating: 4.5,
    reviewCount: 10,
  },
  b: {
    id: 'b',
    slug: 'b',
    brand: 'taffykids',
    title: 'Item B',
    price: 2000,
    compareAtPrice: null,
    gender: 'Boys',
    ageGroups: ['5-6 Years'],
    category: 'Shirts',
    occasion: 'Holiday',
    trend: 'Resort Ready',
    inStock: true,
    isNewArrival: true,
    featuredRank: 2,
    createdAt: '2026-12-02',
    images: [],
    description: '',
    material: '',
    care: [],
    packContents: '',
    styleCode: 'B1',
    rating: 4.8,
    reviewCount: 12,
  },
};

test('clampQuantity enforces minimum quantity of 1', () => {
  assert.equal(clampQuantity(0), 1);
  assert.equal(clampQuantity(-4), 1);
  assert.equal(clampQuantity(3.9), 3);
});

test('calculateCartPricing calculates single-item shipping and no bundle promo', () => {
  const summary = calculateCartPricing(
    [{ productId: 'a', selectedSize: '3-4 Years', quantity: 1 }],
    productsById
  );
  assert.equal(summary.itemCount, 1);
  assert.equal(summary.subtotal, 1000);
  assert.equal(summary.bundlePromoApplied, false);
  assert.equal(summary.bundlePromoDiscount, 0);
  assert.equal(summary.shippingFee, 99);
  assert.equal(summary.total, 1099);
});

test('calculateCartPricing applies Buy 2 Get 40% Off bundle discount and free shipping', () => {
  const summary = calculateCartPricing(
    [
      { productId: 'a', selectedSize: '3-4 Years', quantity: 1 },
      { productId: 'b', selectedSize: '5-6 Years', quantity: 1 },
    ],
    productsById,
    'TAFFY10'
  );
  assert.equal(summary.itemCount, 2);
  assert.equal(summary.subtotal, 3000);
  assert.equal(summary.bundlePromoApplied, true);
  assert.equal(summary.bundlePromoDiscount, 400); // 40% of 1000
  assert.equal(summary.promoCodeDiscount, 260); // 10% of 2600
  assert.equal(summary.shippingFee, 0);
  assert.equal(summary.total, 2340);
});

import type { CartItem, Product } from '../types/store';

export interface CartPricingSummary {
  itemCount: number;
  subtotal: number;
  compareAtSavings: number;
  bundlePromoDiscount: number;
  bundlePromoApplied: boolean;
  promoCodeDiscount: number;
  shippingFee: number;
  freeShippingThreshold: number;
  amountToFreeShipping: number;
  total: number;
}

const FREE_SHIPPING_THRESHOLD = 1499;
const STANDARD_SHIPPING_FEE = 99;

export function clampQuantity(quantity: number): number {
  if (!Number.isFinite(quantity)) {
    return 1;
  }
  return Math.max(1, Math.floor(quantity));
}

export function calculateCartPricing(
  items: CartItem[],
  productsById: Record<string, Product>,
  promoCode?: string
): CartPricingSummary {
  let itemCount = 0;
  let subtotal = 0;
  let compareAtSavings = 0;
  const unitPrices: number[] = [];

  for (const item of items) {
    const product = productsById[item.productId];
    if (!product) continue;
    const qty = clampQuantity(item.quantity);
    itemCount += qty;
    subtotal += product.price * qty;

    if (product.compareAtPrice && product.compareAtPrice > product.price) {
      compareAtSavings += (product.compareAtPrice - product.price) * qty;
    }

    for (let i = 0; i < qty; i += 1) {
      unitPrices.push(product.price);
    }
  }

  // "Buy 2 Get 40% Off" demo promotion: applies 40% off the second item in each pair (sorted lowest to highest pairs)
  let bundlePromoDiscount = 0;
  const bundlePromoApplied = itemCount >= 2;
  if (bundlePromoApplied) {
    const sortedAsc = [...unitPrices].sort((a, b) => a - b);
    const eligiblePairs = Math.floor(sortedAsc.length / 2);
    for (let i = 0; i < eligiblePairs; i += 1) {
      bundlePromoDiscount += Math.round(sortedAsc[i] * 0.4);
    }
  }

  // Optional demo coupon code: TAFFY10 gives extra 10% off after bundle discount
  const normalizedCode = (promoCode || '').trim().toUpperCase();
  const afterBundle = Math.max(0, subtotal - bundlePromoDiscount);
  let promoCodeDiscount = 0;
  if (normalizedCode === 'TAFFY10' && afterBundle > 0) {
    promoCodeDiscount = Math.round(afterBundle * 0.1);
  }

  const netMerchandise = Math.max(0, afterBundle - promoCodeDiscount);
  const shippingFee =
    netMerchandise === 0 || netMerchandise >= FREE_SHIPPING_THRESHOLD
      ? 0
      : STANDARD_SHIPPING_FEE;

  const amountToFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - netMerchandise);
  const total = netMerchandise + shippingFee;

  return {
    itemCount,
    subtotal,
    compareAtSavings,
    bundlePromoDiscount,
    bundlePromoApplied,
    promoCodeDiscount,
    shippingFee,
    freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
    amountToFreeShipping,
    total,
  };
}

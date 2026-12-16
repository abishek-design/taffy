import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { PRODUCTS_BY_ID } from '../data/products';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { AgeGroup, CartItem, DemoOrderReceipt } from '../types/store';
import { calculateCartPricing, clampQuantity, type CartPricingSummary } from '../utils/cartMath';

interface CartContextValue {
  items: CartItem[];
  pricing: CartPricingSummary;
  promoCode: string;
  setPromoCode: (code: string) => void;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addToCart: (productId: string, selectedSize: AgeGroup, quantity?: number) => void;
  updateQuantity: (productId: string, selectedSize: AgeGroup, quantity: number) => void;
  removeFromCart: (productId: string, selectedSize: AgeGroup) => void;
  clearCart: () => void;
  lastOrderReceipt: DemoOrderReceipt | null;
  placeDemoOrder: (details: {
    customerName: string;
    phone: string;
    address: string;
    postalCode: string;
    paymentMethod: 'COD' | 'UPI Demo';
  }) => DemoOrderReceipt;
  clearOrderReceipt: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useLocalStorage<CartItem[]>('taffykids_demo_cart', []);
  const [promoCode, setPromoCode] = useLocalStorage<string>('taffykids_demo_promo', '');
  const [lastOrderReceipt, setLastOrderReceipt] = useLocalStorage<DemoOrderReceipt | null>(
    'taffykids_demo_last_order',
    null
  );
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const pricing = useMemo(
    () => calculateCartPricing(items, PRODUCTS_BY_ID, promoCode),
    [items, promoCode]
  );

  const addToCart = (productId: string, selectedSize: AgeGroup, quantity = 1) => {
    const qty = clampQuantity(quantity);
    setItems((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.productId === productId && item.selectedSize === selectedSize
      );
      if (existingIdx >= 0) {
        const next = [...prev];
        next[existingIdx] = {
          ...next[existingIdx],
          quantity: clampQuantity(next[existingIdx].quantity + qty),
        };
        return next;
      }
      return [...prev, { productId, selectedSize, quantity: qty }];
    });
    setLastOrderReceipt(null);
    setIsDrawerOpen(true);
  };

  const updateQuantity = (productId: string, selectedSize: AgeGroup, quantity: number) => {
    const nextQty = clampQuantity(quantity);
    setItems((prev) =>
      prev.map((item) =>
        item.productId === productId && item.selectedSize === selectedSize
          ? { ...item, quantity: nextQty }
          : item
      )
    );
  };

  const removeFromCart = (productId: string, selectedSize: AgeGroup) => {
    setItems((prev) =>
      prev.filter((item) => !(item.productId === productId && item.selectedSize === selectedSize))
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const placeDemoOrder: CartContextValue['placeDemoOrder'] = (details) => {
    const receipt: DemoOrderReceipt = {
      orderNumber: `TK-${1040 + Math.floor(Math.random() * 899)}`,
      customerName: details.customerName.trim(),
      phone: details.phone.trim(),
      address: details.address.trim(),
      postalCode: details.postalCode.trim(),
      paymentMethod: details.paymentMethod,
      subtotal: pricing.subtotal,
      promoDiscount: pricing.bundlePromoDiscount + pricing.promoCodeDiscount,
      shippingFee: pricing.shippingFee,
      total: pricing.total,
      itemCount: pricing.itemCount,
      placedAt: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };
    setLastOrderReceipt(receipt);
    setItems([]);
    setPromoCode('');
    return receipt;
  };

  const clearOrderReceipt = () => setLastOrderReceipt(null);

  return (
    <CartContext.Provider
      value={{
        items,
        pricing,
        promoCode,
        setPromoCode,
        isDrawerOpen,
        openDrawer: () => setIsDrawerOpen(true),
        closeDrawer: () => setIsDrawerOpen(false),
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        lastOrderReceipt,
        placeDemoOrder,
        clearOrderReceipt,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
}

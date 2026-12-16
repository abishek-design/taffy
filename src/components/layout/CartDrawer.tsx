import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { PRODUCTS_BY_ID } from '../../data/products';
import { formatINR } from '../../utils/catalog';
import { Button } from '../common/Button';
import { GarmentVisual } from '../common/GarmentVisual';

export function CartDrawer() {
  const { items, pricing, isDrawerOpen, closeDrawer, updateQuantity, removeFromCart } = useCart();

  if (!isDrawerOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag drawer"
    >
      <div
        className="fixed inset-0 bg-black/45"
        onClick={closeDrawer}
        aria-hidden="true"
      />
      <aside className="relative w-full max-w-md bg-white h-full flex flex-col shadow-2xl z-10">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border)]">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[var(--foreground)]" aria-hidden="true" />
            <h2 className="font-display text-lg font-semibold text-[var(--foreground)]">
              Your Bag ({pricing.itemCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close shopping bag"
            className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-[var(--surface)] cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="px-5 py-3 bg-[var(--surface)] border-b border-[var(--border)] text-xs text-[var(--foreground)]">
          {pricing.bundlePromoApplied ? (
            <p className="font-medium text-[var(--primary)]">
              Buy 2 Get 40% Off unlocked — saving {formatINR(pricing.bundlePromoDiscount)} on this bag.
            </p>
          ) : (
            <p>
              Add <span className="font-semibold">{Math.max(1, 2 - pricing.itemCount)} more item</span> to unlock{' '}
              <span className="font-semibold text-[var(--primary)]">Buy 2 Get 40% Off</span>.
            </p>
          )}
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {items.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-[var(--surface)] flex items-center justify-center text-[var(--muted-foreground)]">
                <ShoppingBag className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <p className="font-display text-lg font-semibold text-[var(--foreground)]">
                  Your shopping bag is empty
                </p>
                <p className="mt-1 text-sm text-[var(--muted-foreground)]">
                  Explore new arrivals, party dresses, and co-ord sets.
                </p>
              </div>
              <Button to="/collections/new-arrivals-club" onClick={closeDrawer}>
                Shop New Arrivals
              </Button>
            </div>
          ) : (
            items.map((item) => {
              const product = PRODUCTS_BY_ID[item.productId];
              if (!product) return null;
              return (
                <div
                  key={`${item.productId}-${item.selectedSize}`}
                  className="flex gap-3.5 pb-4 border-b border-[var(--border)]"
                >
                  <Link
                    to={`/products/${product.slug}`}
                    onClick={closeDrawer}
                    className="w-20 h-24 rounded-lg overflow-hidden bg-[var(--surface)] border border-[var(--border)] shrink-0"
                  >
                    <GarmentVisual media={product.images[0]} title={product.title} />
                  </Link>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          to={`/products/${product.slug}`}
                          onClick={closeDrawer}
                          className="text-sm font-semibold text-[var(--foreground)] hover:text-[var(--primary)] line-clamp-2 leading-snug"
                        >
                          {product.title}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.productId, item.selectedSize)}
                          aria-label={`Remove ${product.title} size ${item.selectedSize}`}
                          className="p-1.5 text-[var(--muted-foreground)] hover:text-[var(--primary)] cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                      <p className="mt-0.5 text-xs text-[var(--muted-foreground)]">
                        Size: {item.selectedSize}
                      </p>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[var(--border)] rounded-lg bg-white">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.productId, item.selectedSize, item.quantity - 1)
                          }
                          disabled={item.quantity <= 1}
                          aria-label={`Decrease quantity for ${product.title}`}
                          className="w-8 h-8 flex items-center justify-center text-[var(--foreground)] disabled:opacity-40 cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <span className="w-8 text-center text-xs font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.productId, item.selectedSize, item.quantity + 1)
                          }
                          aria-label={`Increase quantity for ${product.title}`}
                          className="w-8 h-8 flex items-center justify-center text-[var(--foreground)] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <p className="text-sm font-semibold text-[var(--foreground)] tabular-nums">
                        {formatINR(product.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {items.length > 0 && (
          <div className="p-5 border-t border-[var(--border)] bg-[var(--surface)] space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[var(--muted-foreground)]">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatINR(pricing.subtotal)}</span>
              </div>
              {pricing.bundlePromoDiscount > 0 && (
                <div className="flex justify-between text-[var(--primary)] font-medium">
                  <span>Buy 2 Get 40% Off</span>
                  <span className="tabular-nums">-{formatINR(pricing.bundlePromoDiscount)}</span>
                </div>
              )}
              <div className="flex justify-between font-semibold text-base text-[var(--foreground)] pt-1 border-t border-[var(--border)]">
                <span>Estimated Total</span>
                <span className="tabular-nums">{formatINR(pricing.total)}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <Button variant="outline" to="/collections/all" onClick={closeDrawer}>
                Keep Shopping
              </Button>
              <Button variant="primary" to="/cart" onClick={closeDrawer}>
                Bag &amp; Checkout
              </Button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}

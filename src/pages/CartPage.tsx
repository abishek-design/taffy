import { CheckCircle2, Minus, Plus, ShieldAlert, ShoppingBag, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/common/Button';
import { GarmentVisual } from '../components/common/GarmentVisual';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { PRODUCTS_BY_ID } from '../data/products';
import { formatINR } from '../utils/catalog';

export function CartPage() {
  const {
    items,
    pricing,
    promoCode,
    setPromoCode,
    updateQuantity,
    removeFromCart,
    clearCart,
    lastOrderReceipt,
    placeDemoOrder,
    clearOrderReceipt,
  } = useCart();
  const { user } = useAuth();

  const [promoInput, setPromoInput] = useState(promoCode);
  const [promoMessage, setPromoMessage] = useState('');

  const [customerName, setCustomerName] = useState(user?.name ?? '');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'UPI Demo'>('COD');
  const [checkoutError, setCheckoutError] = useState('');

  useEffect(() => {
    if (user?.name && !customerName) {
      setCustomerName(user.name);
    }
  }, [user, customerName]);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = promoInput.trim().toUpperCase();
    setPromoCode(cleaned);
    if (!cleaned) {
      setPromoMessage('');
    } else if (cleaned === 'TAFFY10') {
      setPromoMessage('Demo code TAFFY10 applied for an extra 10% off.');
    } else {
      setPromoMessage('Unknown demo code. Try TAFFY10 for an extra 10% off.');
    }
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customerName.trim().length < 2) {
      setCheckoutError('Please enter recipient full name.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setCheckoutError('Please enter a valid 10-digit contact phone number.');
      return;
    }
    if (address.trim().length < 6) {
      setCheckoutError('Please enter a complete demo delivery address.');
      return;
    }
    if (postalCode.replace(/\D/g, '').length < 6) {
      setCheckoutError('Please enter a valid 6-digit PIN / postal code.');
      return;
    }
    setCheckoutError('');
    placeDemoOrder({
      customerName,
      phone,
      address,
      postalCode,
      paymentMethod,
    });
  };

  if (lastOrderReceipt && items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="rounded-2xl border border-[var(--border)] bg-white p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-8 h-8 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-emerald-700">
                Simulated Demo Checkout Complete
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--foreground)] mt-1">
                Order {lastOrderReceipt.orderNumber} Confirmed
              </h1>
              <p className="mt-1 text-sm text-[var(--muted-foreground)]">
                Placed on {lastOrderReceipt.placedAt} · No real payment was charged.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[var(--surface)] border border-[var(--border)] space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-[var(--muted-foreground)]">Recipient</span>
              <span className="font-medium text-[var(--foreground)]">
                {lastOrderReceipt.customerName}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--muted-foreground)]">Delivery Address</span>
              <span className="font-medium text-[var(--foreground)] text-right max-w-xs">
                {lastOrderReceipt.address}, {lastOrderReceipt.postalCode}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--muted-foreground)]">Demo Payment Mode</span>
              <span className="font-medium text-[var(--foreground)]">
                {lastOrderReceipt.paymentMethod}
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t border-[var(--border)] font-semibold text-base">
              <span>Demo Order Total ({lastOrderReceipt.itemCount} items)</span>
              <span className="tabular-nums">{formatINR(lastOrderReceipt.total)}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button
              variant="primary"
              to="/collections/new-arrivals-club"
              onClick={clearOrderReceipt}
            >
              Continue Browsing
            </Button>
            <Button variant="outline" to="/" onClick={clearOrderReceipt}>
              Back to Homepage
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[var(--border)] mb-8">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-[var(--primary)]">
            Shopping Bag &amp; Demo Checkout
          </p>
          <h1 className="font-display text-3xl font-bold text-[var(--foreground)] mt-1">
            Your Bag ({pricing.itemCount})
          </h1>
        </div>
        {items.length > 0 && (
          <button
            type="button"
            onClick={clearCart}
            className="text-xs font-medium text-[var(--muted-foreground)] hover:text-[var(--primary)] cursor-pointer self-start sm:self-auto"
          >
            Empty Bag
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="py-16 px-6 text-center rounded-2xl bg-[var(--surface)] border border-[var(--border)] space-y-4">
          <div className="w-14 h-14 mx-auto rounded-full bg-white border border-[var(--border)] flex items-center justify-center text-[var(--muted-foreground)]">
            <ShoppingBag className="w-6 h-6" aria-hidden="true" />
          </div>
          <div>
            <h2 className="font-display text-xl font-semibold text-[var(--foreground)]">
              Your shopping bag is currently empty
            </h2>
            <p className="mt-1 text-sm text-[var(--muted-foreground)] max-w-md mx-auto">
              Add any 2 items to unlock our Buy 2 Get 40% Off bundle offer automatically.
            </p>
          </div>
          <Button variant="primary" to="/collections/new-arrivals-club">
            Shop New Arrivals
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Bag Line Items */}
          <div className="lg:col-span-7 space-y-4">
            <div className="p-4 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-sm flex flex-wrap items-center justify-between gap-2">
              {pricing.bundlePromoApplied ? (
                <p className="font-medium text-[var(--primary)]">
                  Buy 2 Get 40% Off unlocked — saving {formatINR(pricing.bundlePromoDiscount)}
                </p>
              ) : (
                <p className="text-[var(--foreground)]">
                  Add 1 more piece to unlock <span className="font-semibold text-[var(--primary)]">Buy 2 Get 40% Off</span>.
                </p>
              )}
              <span className="text-xs text-[var(--muted-foreground)] tabular-nums">
                {pricing.amountToFreeShipping === 0
                  ? 'Free demo shipping unlocked'
                  : `Add ${formatINR(pricing.amountToFreeShipping)} more for free shipping`}
              </span>
            </div>

            {items.map((item) => {
              const product = PRODUCTS_BY_ID[item.productId];
              if (!product) return null;
              return (
                <div
                  key={`${item.productId}-${item.selectedSize}`}
                  className="flex gap-4 p-4 rounded-2xl border border-[var(--border)] bg-white"
                >
                  <Link
                    to={`/products/${product.slug}`}
                    className="w-24 h-32 rounded-xl overflow-hidden bg-[var(--surface)] border border-[var(--border)] shrink-0"
                  >
                    <GarmentVisual media={product.images[0]} title={product.title} />
                  </Link>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-[var(--muted-foreground)]">
                          {product.brand} · {product.category}
                        </p>
                        <Link
                          to={`/products/${product.slug}`}
                          className="text-sm sm:text-base font-semibold text-[var(--foreground)] hover:text-[var(--primary)] line-clamp-2"
                        >
                          {product.title}
                        </Link>
                        <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                          Age Size: <span className="font-medium text-[var(--foreground)]">{item.selectedSize}</span>
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.productId, item.selectedSize)}
                        aria-label={`Remove ${product.title} size ${item.selectedSize}`}
                        className="p-2 rounded-lg text-[var(--muted-foreground)] hover:text-[var(--primary)] hover:bg-[var(--surface)] cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                      <div className="inline-flex items-center border border-[var(--border)] rounded-lg bg-white">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.productId, item.selectedSize, item.quantity - 1)
                          }
                          disabled={item.quantity <= 1}
                          aria-label={`Decrease quantity for ${product.title}`}
                          className="w-9 h-9 flex items-center justify-center disabled:opacity-40 cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <span className="w-9 text-center text-sm font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.productId, item.selectedSize, item.quantity + 1)
                          }
                          aria-label={`Increase quantity for ${product.title}`}
                          className="w-9 h-9 flex items-center justify-center cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="text-right tabular-nums">
                        <p className="text-base font-semibold text-[var(--foreground)]">
                          {formatINR(product.price * item.quantity)}
                        </p>
                        {item.quantity > 1 && (
                          <p className="text-xs text-[var(--muted-foreground)]">
                            {formatINR(product.price)} each
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Order Summary + Demo Checkout Form */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 space-y-4">
              <h2 className="font-display text-lg font-semibold text-[var(--foreground)]">
                Order Summary
              </h2>

              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <label htmlFor="promo-code-input" className="sr-only">
                  Demo promo code
                </label>
                <input
                  id="promo-code-input"
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Demo code: TAFFY10"
                  className="flex-1 h-10 px-3 rounded-lg border border-[var(--border)] bg-white text-sm uppercase focus:outline-2 focus:outline-[var(--foreground)]"
                />
                <Button type="submit" variant="outline" size="sm" className="h-10">
                  Apply
                </Button>
              </form>
              {promoMessage && (
                <p className="text-xs font-medium text-[var(--foreground)]">{promoMessage}</p>
              )}

              <div className="space-y-2 pt-2 border-t border-[var(--border)] text-sm">
                <div className="flex justify-between text-[var(--muted-foreground)]">
                  <span>Bag Subtotal</span>
                  <span className="tabular-nums">{formatINR(pricing.subtotal)}</span>
                </div>
                {pricing.bundlePromoDiscount > 0 && (
                  <div className="flex justify-between text-[var(--primary)] font-medium">
                    <span>Buy 2 Get 40% Off</span>
                    <span className="tabular-nums">-{formatINR(pricing.bundlePromoDiscount)}</span>
                  </div>
                )}
                {pricing.promoCodeDiscount > 0 && (
                  <div className="flex justify-between text-[var(--primary)] font-medium">
                    <span>Promo (TAFFY10)</span>
                    <span className="tabular-nums">-{formatINR(pricing.promoCodeDiscount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[var(--muted-foreground)]">
                  <span>Shipping</span>
                  <span className="tabular-nums">
                    {pricing.shippingFee === 0 ? 'Free' : formatINR(pricing.shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between pt-3 border-t border-[var(--border)] font-semibold text-base text-[var(--foreground)]">
                  <span>Total Payable (Demo)</span>
                  <span className="tabular-nums">{formatINR(pricing.total)}</span>
                </div>
              </div>
            </div>

            {/* Simulated Demo Checkout */}
            <form
              onSubmit={handleCheckoutSubmit}
              className="rounded-2xl border border-[var(--border)] bg-white p-6 space-y-4"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-[var(--primary)]">
                    Frontend Simulation Only
                  </p>
                  <h2 className="font-display text-lg font-semibold text-[var(--foreground)]">
                    Demo Checkout Details
                  </h2>
                </div>
                {!user && (
                  <Link
                    to="/login"
                    className="text-xs font-medium text-[var(--primary)] hover:underline shrink-0"
                  >
                    Demo Sign In
                  </Link>
                )}
              </div>

              <div className="p-3 rounded-lg bg-[var(--accent-soft)] border border-amber-200 flex items-start gap-2 text-xs text-amber-950">
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" aria-hidden="true" />
                <span>
                  Demo flow only: never enter real payment card numbers. This creates a local order receipt preview.
                </span>
              </div>

              <div className="space-y-3">
                <div>
                  <label htmlFor="checkout-name" className="block text-xs font-medium mb-1">
                    Recipient Full Name
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Aarav Sharma"
                    className="w-full h-10 px-3 rounded-lg border border-[var(--border)] text-sm focus:outline-2 focus:outline-[var(--foreground)]"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="checkout-phone" className="block text-xs font-medium mb-1">
                      Phone Number
                    </label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="9876543210"
                      className="w-full h-10 px-3 rounded-lg border border-[var(--border)] text-sm tabular-nums focus:outline-2 focus:outline-[var(--foreground)]"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="checkout-pin" className="block text-xs font-medium mb-1">
                      PIN / Postal Code
                    </label>
                    <input
                      id="checkout-pin"
                      type="text"
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      placeholder="400072"
                      className="w-full h-10 px-3 rounded-lg border border-[var(--border)] text-sm tabular-nums focus:outline-2 focus:outline-[var(--foreground)]"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="checkout-address" className="block text-xs font-medium mb-1">
                    Delivery Address
                  </label>
                  <textarea
                    id="checkout-address"
                    rows={2}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Flat 4B, Green Park Avenue, Andheri East, Mumbai"
                    className="w-full p-3 rounded-lg border border-[var(--border)] text-sm focus:outline-2 focus:outline-[var(--foreground)]"
                    required
                  />
                </div>

                <div>
                  <span className="block text-xs font-medium mb-1.5">Demo Payment Mode</span>
                  <div className="grid grid-cols-2 gap-2">
                    {(['COD', 'UPI Demo'] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setPaymentMethod(mode)}
                        aria-pressed={paymentMethod === mode}
                        className={`h-10 rounded-lg border text-xs font-medium cursor-pointer transition-colors ${
                          paymentMethod === mode
                            ? 'bg-[var(--foreground)] text-white border-[var(--foreground)]'
                            : 'bg-white text-[var(--foreground)] border-[var(--border)]'
                        }`}
                      >
                        {mode === 'COD' ? 'Cash on Delivery (Demo)' : 'UPI Simulation'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {checkoutError && (
                <p role="alert" className="text-xs font-medium text-[var(--primary)]">
                  {checkoutError}
                </p>
              )}

              <Button type="submit" variant="primary" size="lg" className="w-full">
                Place Demo Order · {formatINR(pricing.total)}
              </Button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

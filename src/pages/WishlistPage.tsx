import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/common/Button';
import { GarmentVisual } from '../components/common/GarmentVisual';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { PRODUCTS_BY_ID } from '../data/products';
import type { AgeGroup } from '../types/store';
import { formatINR } from '../utils/catalog';

export function WishlistPage() {
  const { wishlistIds, removeFromWishlist, clearWishlist } = useWishlist();
  const { addToCart } = useCart();
  const [selectedSizes, setSelectedSizes] = useState<Record<string, AgeGroup>>({});

  const savedProducts = wishlistIds
    .map((id) => PRODUCTS_BY_ID[id])
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[var(--border)] mb-8">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-[var(--primary)]">
            Saved Favorites
          </p>
          <h1 className="font-display text-3xl font-bold text-[var(--foreground)] mt-1">
            Your Wishlist ({savedProducts.length})
          </h1>
        </div>
        {savedProducts.length > 0 && (
          <button
            type="button"
            onClick={clearWishlist}
            className="text-xs font-medium text-[var(--muted-foreground)] hover:text-[var(--primary)] cursor-pointer self-start sm:self-auto"
          >
            Clear Wishlist
          </button>
        )}
      </div>

      {savedProducts.length === 0 ? (
        <div className="py-16 px-6 text-center rounded-2xl bg-[var(--surface)] border border-[var(--border)] space-y-4">
          <div className="w-14 h-14 mx-auto rounded-full bg-white border border-[var(--border)] flex items-center justify-center text-[var(--muted-foreground)]">
            <Heart className="w-6 h-6" aria-hidden="true" />
          </div>
          <div>
            <h2 className="font-display text-xl font-semibold text-[var(--foreground)]">
              No saved outfits yet
            </h2>
            <p className="mt-1 text-sm text-[var(--muted-foreground)] max-w-md mx-auto">
              Tap the heart icon on any dress, varsity jacket, or co-ord set to keep track of your favorites here.
            </p>
          </div>
          <Button variant="primary" to="/collections/new-arrivals-club">
            Explore New Arrivals
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {savedProducts.map((product) => {
            const chosenSize = selectedSizes[product.id] ?? product.ageGroups[0];
            return (
              <article
                key={product.id}
                className="rounded-2xl border border-[var(--border)] bg-white p-4 flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-[var(--surface)] border border-[var(--border)]">
                    <Link to={`/products/${product.slug}`} className="block w-full h-full">
                      <GarmentVisual media={product.images[0]} title={product.title} />
                    </Link>
                    <button
                      type="button"
                      onClick={() => removeFromWishlist(product.id)}
                      aria-label={`Remove ${product.title} from wishlist`}
                      className="absolute top-2.5 right-2.5 w-9 h-9 rounded-full bg-white border border-[var(--border)] flex items-center justify-center text-[var(--muted-foreground)] hover:text-[var(--primary)] cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="mt-3">
                    <p className="text-[11px] uppercase tracking-wider text-[var(--muted-foreground)]">
                      {product.gender} · {product.category}
                    </p>
                    <Link
                      to={`/products/${product.slug}`}
                      className="mt-1 block text-sm font-semibold text-[var(--foreground)] hover:text-[var(--primary)] line-clamp-2"
                    >
                      {product.title}
                    </Link>
                    <p className="mt-1 text-sm font-semibold text-[var(--foreground)] tabular-nums">
                      {formatINR(product.price)}
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[var(--border)] space-y-2.5">
                  <div>
                    <label
                      htmlFor={`wishlist-size-${product.id}`}
                      className="sr-only"
                    >
                      Select size for {product.title}
                    </label>
                    <select
                      id={`wishlist-size-${product.id}`}
                      value={chosenSize}
                      onChange={(e) =>
                        setSelectedSizes((prev) => ({
                          ...prev,
                          [product.id]: e.target.value as AgeGroup,
                        }))
                      }
                      className="w-full h-9 px-2.5 rounded-lg border border-[var(--border)] text-xs font-medium bg-[var(--surface)]"
                    >
                      {product.ageGroups.map((age) => (
                        <option key={age} value={age}>
                          Size: {age}
                        </option>
                      ))}
                    </select>
                  </div>

                  <Button
                    variant="primary"
                    size="sm"
                    disabled={!product.inStock}
                    onClick={() => addToCart(product.id, chosenSize, 1)}
                    className="w-full"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{product.inStock ? 'Move to Bag' : 'Out of Stock'}</span>
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

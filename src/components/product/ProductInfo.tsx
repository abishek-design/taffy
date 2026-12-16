import { Check, Heart, ShoppingBag, Tag } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import type { AgeGroup, Product } from '../../types/store';
import { formatRsDecimal } from '../../utils/catalog';
import { Button } from '../common/Button';
import { RatingStars } from '../common/RatingStars';
import { QuantitySelector } from './QuantitySelector';
import { VariantSelector } from './VariantSelector';

interface ProductInfoProps {
  product: Product;
  onJumpToReviews: () => void;
}

export function ProductInfo({ product, onJumpToReviews }: ProductInfoProps) {
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const [selectedSize, setSelectedSize] = useState<AgeGroup | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [sizeError, setSizeError] = useState('');
  const [justAdded, setJustAdded] = useState(false);

  const saved = isWishlisted(product.id);

  const handleAddToCart = () => {
    if (!product.inStock) {
      return;
    }
    if (!selectedSize) {
      setSizeError('Please choose an age size before adding this fit to your bag.');
      return;
    }
    setSizeError('');
    addToCart(product.id, selectedSize, quantity);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[var(--muted-foreground)]">
          <span>{product.brand}</span>
          <span aria-hidden="true">·</span>
          <span>{product.gender}</span>
          <span aria-hidden="true">·</span>
          <span>{product.category}</span>
        </div>

        <h1 className="mt-2 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--foreground)] text-balance">
          {product.title}
        </h1>

        <div className="mt-3 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={onJumpToReviews}
            className="inline-flex items-center hover:opacity-80 cursor-pointer"
          >
            <RatingStars rating={product.rating} reviewCount={product.reviewCount} size="md" />
          </button>
          <span className="text-xs font-medium text-[var(--muted-foreground)]">
            {product.inStock ? 'In Stock · Ready to Ship (Demo)' : 'Currently Out of Stock'}
          </span>
        </div>
      </div>

      {/* Pricing & Offer Explanation */}
      <div className="pt-4 border-t border-[var(--border)]">
        <div className="flex items-baseline gap-3 tabular-nums">
          <span className="text-2xl sm:text-3xl font-bold text-[var(--foreground)]">
            {formatRsDecimal(product.price)}
          </span>
          {product.compareAtPrice && (
            <span className="text-base text-[var(--muted-foreground)] line-through">
              {formatRsDecimal(product.compareAtPrice)}
            </span>
          )}
          {product.discountLabel && (
            <span className="text-sm font-semibold text-[var(--primary)]">
              {product.discountLabel}
            </span>
          )}
        </div>
        <p className="mt-1 text-xs text-[var(--muted-foreground)]">
          Inclusive of demo taxes · Style ID: {product.styleCode}
        </p>

        <div className="mt-4 p-3.5 rounded-xl bg-[var(--surface)] border border-[var(--border)] flex items-start gap-2.5">
          <Tag className="w-4 h-4 text-[var(--primary)] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="text-xs leading-relaxed">
            <p className="font-semibold text-[var(--foreground)]">
              Buy 2 Get 40% Off Automatic Bundle Offer
            </p>
            <p className="text-[var(--muted-foreground)]">
              Add any two items to your bag and get 40% off the second item automatically, plus an extra 10% off with demo code <span className="font-semibold text-[var(--foreground)]">TAFFY10</span>.
            </p>
          </div>
        </div>
      </div>

      {/* Variant Selection */}
      <VariantSelector
        ageGroups={product.ageGroups}
        selectedSize={selectedSize}
        onSelect={(size) => {
          setSelectedSize(size);
          setSizeError('');
        }}
        validationError={sizeError}
      />

      {/* Quantity, Add to Cart & Wishlist */}
      <div className="pt-2 flex flex-wrap items-center gap-3">
        <QuantitySelector quantity={quantity} onChange={setQuantity} />

        <Button
          variant="primary"
          size="lg"
          disabled={!product.inStock}
          onClick={handleAddToCart}
          className="flex-1 min-w-[180px] h-12"
        >
          {justAdded ? (
            <>
              <Check className="w-4 h-4" aria-hidden="true" />
              <span>Added to Bag</span>
            </>
          ) : (
            <>
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              <span>{product.inStock ? 'Add to Cart' : 'Out of Stock'}</span>
            </>
          )}
        </Button>

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
          aria-pressed={saved}
          className={`h-12 px-4 rounded-lg border flex items-center justify-center gap-2 text-sm font-medium transition-colors cursor-pointer ${
            saved
              ? 'border-[var(--primary)] bg-rose-50 text-[var(--primary)]'
              : 'border-[var(--border)] bg-white text-[var(--foreground)] hover:border-[var(--foreground)]'
          }`}
        >
          <Heart
            className={`w-4 h-4 ${saved ? 'fill-[var(--primary)] text-[var(--primary)]' : ''}`}
            aria-hidden="true"
          />
          <span>{saved ? 'Saved' : 'Wishlist'}</span>
        </button>
      </div>

      <p className="text-sm text-[var(--muted-foreground)] leading-relaxed pt-2 border-t border-[var(--border)]">
        {product.description}
      </p>
    </div>
  );
}

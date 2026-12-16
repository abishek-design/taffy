import { Heart, ShoppingBag } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import type { Product } from '../../types/store';
import { formatRsDecimal } from '../../utils/catalog';
import { GarmentVisual } from './GarmentVisual';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const saved = isWishlisted(product.id);
  const currentMedia = product.images[activeImageIdx] ?? product.images[0];
  const defaultSize = product.ageGroups[0];
  const hasMultipleImages = product.images.length > 1;

  return (
    <article
      className="group flex flex-col bg-white"
      onMouseEnter={() => {
        if (hasMultipleImages) {
          setActiveImageIdx(1);
        }
      }}
      onMouseLeave={() => setActiveImageIdx(0)}
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F5F5F5]">
        <Link
          to={`/products/${product.slug}`}
          className="block w-full h-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          aria-label={`View ${product.title}`}
        >
          <GarmentVisual
            media={currentMedia}
            title={product.title}
            className="transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </Link>

        {/* Wishlist Heart Circle */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={saved ? `Remove ${product.title} from wishlist` : `Save ${product.title} to wishlist`}
          aria-pressed={saved}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white shadow-sm flex items-center justify-center text-neutral-900 hover:text-[var(--primary)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-black"
        >
          <Heart
            className={`w-4 h-4 ${saved ? 'fill-[var(--primary)] text-[var(--primary)]' : ''}`}
            aria-hidden="true"
          />
        </button>

        {/* Multi-image Carousel Dots matching reference video */}
        {hasMultipleImages && (
          <div
            className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
            aria-label="Preview product angles"
          >
            {product.images.map((img, idx) => (
              <button
                key={img.id}
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  setActiveImageIdx(idx);
                }}
                aria-label={`View angle ${idx + 1} of ${product.title}`}
                className={`w-2 h-2 rounded-full transition-colors cursor-pointer ${
                  idx === activeImageIdx ? 'bg-neutral-900' : 'bg-neutral-400/70 hover:bg-neutral-700'
                }`}
              />
            ))}
          </div>
        )}

        {/* Quick Add on hover */}
        {product.inStock && defaultSize && (
          <button
            type="button"
            onClick={() => addToCart(product.id, defaultSize, 1)}
            aria-label={`Quick add ${product.title} (${defaultSize}) to cart`}
            className="absolute bottom-2.5 right-2.5 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-150 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-black text-white text-[11px] font-medium hover:bg-[var(--primary)] cursor-pointer shadow-sm whitespace-nowrap"
          >
            <ShoppingBag className="w-3 h-3" aria-hidden="true" />
            <span>Quick Add</span>
          </button>
        )}

        {!product.inStock && (
          <div className="absolute bottom-2.5 left-2.5 px-2.5 py-1 bg-white/95 border border-neutral-200 text-[10px] uppercase tracking-wider font-medium text-neutral-600">
            Out of Stock
          </div>
        )}
      </div>

      {/* Minimal Reference Typography Stack */}
      <div className="pt-3 flex flex-col gap-1 flex-1">
        <p className="text-[11px] text-neutral-500">{product.brand}</p>

        <Link
          to={`/products/${product.slug}`}
          className="text-[13px] font-normal text-neutral-900 hover:underline underline-offset-2 line-clamp-2 leading-snug focus-visible:outline-2 focus-visible:outline-black"
        >
          {product.title}
        </Link>

        <div className="pt-0.5 flex items-baseline gap-2 tabular-nums">
          <span className="text-[13px] font-normal text-neutral-900">
            {formatRsDecimal(product.price)}
          </span>
          {product.compareAtPrice && (
            <span className="text-[11px] text-neutral-400 line-through">
              {formatRsDecimal(product.compareAtPrice)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

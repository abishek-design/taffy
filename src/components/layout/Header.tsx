import { ChevronDown, Heart, Menu, Search, ShoppingBag } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { TOP_NAVIGATION } from '../../data/navigation';
import type { NavTopItem } from '../../types/store';
import { MegaMenu } from './MegaMenu';
import { MobileMenu } from './MobileMenu';

interface HeaderProps {
  onOpenSearch: () => void;
}

export function TaffyWordmark() {
  return (
    <span
      className="font-display text-2xl sm:text-[1.75rem] font-extrabold tracking-tight leading-none inline-flex items-baseline select-none text-[#F49AC1]"
      aria-label="taffykids"
    >
      taffykids
    </span>
  );
}

export function Header({ onOpenSearch }: HeaderProps) {
  const { pricing, openDrawer } = useCart();
  const { wishlistIds } = useWishlist();
  const { user } = useAuth();
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  const primaryRow = TOP_NAVIGATION.slice(0, 7);
  const trendsItem = TOP_NAVIGATION[7];

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setActiveMenuId(null);
      }
    }
    function handleClickOutside(e: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setActiveMenuId(null);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const renderNavItem = (item: NavTopItem, isTopRow = false) => {
    const hasDropdown = item.columns.length > 0;
    const isActive = hasDropdown && activeMenuId === item.id;

    return (
      <div
        key={item.id}
        className="relative"
        onMouseEnter={() => setActiveMenuId(hasDropdown ? item.id : null)}
        onFocus={() => setActiveMenuId(hasDropdown ? item.id : null)}
      >
        <Link
          to={item.to}
          onClick={() => setActiveMenuId(null)}
          aria-expanded={hasDropdown ? isActive : undefined}
          className={`inline-flex items-center gap-1 py-1.5 text-[11px] font-medium uppercase tracking-[0.06em] whitespace-nowrap transition-colors ${
            isActive ? 'text-black' : 'text-neutral-800 hover:text-black'
          } focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black`}
        >
          <span>{item.label}</span>
          {hasDropdown && (
            <ChevronDown
              className={`w-3 h-3 text-neutral-500 transition-transform duration-150 ${
                isActive ? 'rotate-180 text-black' : ''
              }`}
              aria-hidden="true"
            />
          )}
        </Link>

        {isActive && (
          <MegaMenu
            item={item}
            isTopRow={isTopRow}
            onNavigate={() => setActiveMenuId(null)}
          />
        )}
      </div>
    );
  };

  return (
    <>
      <header
        ref={headerRef}
        onMouseLeave={() => setActiveMenuId(null)}
        className="sticky top-0 z-40 bg-white border-b border-neutral-200"
      >
        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5 lg:py-3 flex items-center justify-between gap-4">
          {/* Left: Mobile Trigger + Brand Logo (centered on mobile, left on desktop) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden w-10 h-10 -ml-2 flex items-center justify-center rounded-lg hover:bg-neutral-100 text-neutral-900 cursor-pointer focus-visible:outline-2 focus-visible:outline-black"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
            <Link
              to="/"
              onClick={() => setActiveMenuId(null)}
              className="absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
            >
              <TaffyWordmark />
            </Link>
          </div>

          {/* Center: Desktop Two-Row Uppercase Storefront Navigation */}
          <nav
            className="hidden lg:flex flex-col items-center justify-center gap-1.5 flex-1 min-w-0"
            aria-label="Main storefront navigation"
          >
            <div className="flex items-center justify-center gap-5 xl:gap-6">
              {primaryRow.map((item) => renderNavItem(item, true))}
            </div>

            <div className="flex items-center justify-center gap-10">
              {trendsItem && renderNavItem(trendsItem, false)}
              <Link
                to="/login"
                onClick={() => setActiveMenuId(null)}
                aria-label={user ? `Account (${user.name})` : 'Sign in'}
                className="py-1.5 text-[11px] font-medium uppercase tracking-[0.06em] text-neutral-800 hover:text-black whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
              >
                {user ? `HI, ${user.name.split(' ')[0].toUpperCase()}` : 'LOGIN'}
              </Link>
            </div>
          </nav>

          {/* Right: Minimal Icon + Badge Cluster */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search products"
              className="w-9 h-9 flex items-center justify-center text-neutral-900 hover:text-[var(--primary)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-black"
            >
              <Search className="w-[19px] h-[19px] stroke-[1.75]" aria-hidden="true" />
            </button>

            <Link
              to="/wishlist"
              aria-label={`Wishlist, ${wishlistIds.length} saved items`}
              className="relative w-9 h-9 flex items-center justify-center text-neutral-900 hover:text-[var(--primary)] transition-colors focus-visible:outline-2 focus-visible:outline-black"
            >
              <Heart className="w-[19px] h-[19px] stroke-[1.75]" aria-hidden="true" />
              <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-black text-white text-[10px] font-semibold flex items-center justify-center tabular-nums">
                {wishlistIds.length}
              </span>
            </Link>

            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Shopping bag, ${pricing.itemCount} items`}
              className="relative w-9 h-9 flex items-center justify-center text-neutral-900 hover:text-[var(--primary)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-black"
            >
              <ShoppingBag className="w-[19px] h-[19px] stroke-[1.75]" aria-hidden="true" />
              <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-black text-white text-[10px] font-semibold flex items-center justify-center tabular-nums">
                {pricing.itemCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onOpenSearch={onOpenSearch}
        wishlistCount={wishlistIds.length}
        cartCount={pricing.itemCount}
        userName={user?.name}
      />
    </>
  );
}

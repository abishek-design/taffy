import { ChevronDown, Heart, Search, ShoppingBag, User, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { TOP_NAVIGATION } from '../../data/navigation';
import { TaffyWordmark } from './Header';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSearch: () => void;
  wishlistCount: number;
  cartCount: number;
  userName?: string | null;
}

export function MobileMenu({
  isOpen,
  onClose,
  onOpenSearch,
  wishlistCount,
  cartCount,
  userName,
}: MobileMenuProps) {
  const [expandedId, setExpandedId] = useState<string | null>('shop-by-category');

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden flex"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
    >
      <div
        className="fixed inset-0 bg-black/40"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative w-full max-w-sm bg-white h-full flex flex-col shadow-xl overflow-y-auto">
        <div className="flex items-center justify-between px-5 py-4 border-b border-neutral-200">
          <TaffyWordmark />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close mobile menu"
            className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-neutral-100 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="px-5 py-3 border-b border-neutral-200 flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenSearch();
            }}
            className="flex-1 flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-neutral-50 border border-neutral-200 text-sm text-neutral-600 cursor-pointer text-left"
          >
            <Search className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Search dresses, sets, jackets...</span>
          </button>
        </div>

        <nav className="flex-1 px-5 py-3 divide-y divide-neutral-200" aria-label="Mobile categories">
          {TOP_NAVIGATION.map((section) => {
            const hasDropdown = section.columns.length > 0;
            const isExpanded = expandedId === section.id;

            if (!hasDropdown) {
              return (
                <div key={section.id} className="py-3">
                  <Link
                    to={section.to}
                    onClick={onClose}
                    className="block py-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-neutral-900 hover:text-[var(--primary)]"
                  >
                    {section.label}
                  </Link>
                </div>
              );
            }

            return (
              <div key={section.id} className="py-3">
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : section.id)}
                  aria-expanded={isExpanded}
                  className="w-full flex items-center justify-between py-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-neutral-900 cursor-pointer"
                >
                  <span>{section.label}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-150 ${
                      isExpanded ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isExpanded && (
                  <div className="mt-2 pl-2 space-y-2 pb-1">
                    {section.columns.map((col) => (
                      <ul key={col.heading} className="space-y-1">
                        {col.links.map((link) => (
                          <li key={link.label}>
                            <Link
                              to={link.to}
                              onClick={onClose}
                              className="block py-1.5 text-xs uppercase tracking-[0.05em] text-neutral-700 hover:text-black"
                            >
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="p-5 border-t border-neutral-200 bg-neutral-50 space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <Link
              to="/wishlist"
              onClick={onClose}
              className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-white border border-neutral-200 text-xs font-semibold uppercase tracking-wider text-neutral-900"
            >
              <Heart className="w-4 h-4" aria-hidden="true" />
              <span>Wishlist ({wishlistCount})</span>
            </Link>
            <Link
              to="/cart"
              onClick={onClose}
              className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-white border border-neutral-200 text-xs font-semibold uppercase tracking-wider text-neutral-900"
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              <span>Bag ({cartCount})</span>
            </Link>
          </div>
          <Link
            to="/login"
            onClick={onClose}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-black text-white text-xs font-semibold uppercase tracking-wider"
          >
            <User className="w-4 h-4" aria-hidden="true" />
            <span>{userName ? `Signed in: ${userName}` : 'Login'}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

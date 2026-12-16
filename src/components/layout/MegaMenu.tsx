import { Link } from 'react-router-dom';
import type { NavTopItem } from '../../types/store';

interface MegaMenuProps {
  item: NavTopItem;
  onNavigate: () => void;
  isTopRow?: boolean;
}

export function MegaMenu({ item, onNavigate, isTopRow = false }: MegaMenuProps) {
  if (item.columns.length === 0) {
    return null;
  }

  return (
    <div
      className={`absolute left-0 top-full z-50 ${isTopRow ? 'pt-9' : 'pt-2.5'}`}
      role="region"
      aria-label={`${item.label} submenu`}
    >
      <div className="min-w-[205px] bg-white border border-neutral-200 shadow-lg py-2">
        {item.columns.map((column) => (
          <ul key={column.heading} className="py-0.5">
            {column.links.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.to}
                  onClick={onNavigate}
                  className="block px-5 py-2 text-[11px] font-medium uppercase tracking-[0.06em] text-neutral-700 hover:text-black hover:bg-neutral-50 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-black"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

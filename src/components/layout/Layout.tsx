import { useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { AnnouncementBar } from './AnnouncementBar';
import { CartDrawer } from './CartDrawer';
import { ChatAssistantWidget } from './ChatAssistantWidget';
import { Footer } from './Footer';
import { Header } from './Header';
import { SearchOverlay } from './SearchOverlay';

export function Layout({ children }: { children: ReactNode }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const { pathname } = useLocation();
  const isPortalRoute =
    pathname === '/login' ||
    pathname === '/orders' ||
    pathname === '/support' ||
    pathname === '/returns';

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)]">
      <AnnouncementBar />
      <Header onOpenSearch={() => setSearchOpen(true)} />
      <main className="flex-1">{children}</main>
      <Footer />
      {!isPortalRoute && <ChatAssistantWidget />}
      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      <CartDrawer />
    </div>
  );
}

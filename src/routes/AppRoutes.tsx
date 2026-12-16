import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { CartPage } from '../pages/CartPage';
import { CollectionPage } from '../pages/CollectionPage';
import { HomePage } from '../pages/HomePage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { OrdersSupportPage } from '../pages/OrdersSupportPage';
import { ProductPage } from '../pages/ProductPage';
import { WishlistPage } from '../pages/WishlistPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);
  return null;
}

export function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/collections/:slug" element={<CollectionPage />} />
        <Route path="/products/:slug" element={<ProductPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/login" element={<OrdersSupportPage />} />
        <Route path="/orders" element={<OrdersSupportPage />} />
        <Route path="/support" element={<OrdersSupportPage />} />
        <Route path="/returns" element={<OrdersSupportPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}

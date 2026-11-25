import { Route, Routes } from 'react-router';
import { StorefrontLayout } from '../layouts/StorefrontLayout';
import { CatalogPage } from '../pages/CatalogPage';
import { ProductPage } from '../pages/ProductPage';

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<StorefrontLayout />}>
        <Route index element={<CatalogPage />} />
        <Route path="product/:id" element={<ProductPage />} />
        <Route path="products/:id" element={<ProductPage />} />
        <Route path="*" element={null} />
      </Route>
    </Routes>
  );
}

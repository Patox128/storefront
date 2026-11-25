import { Route, Routes } from 'react-router';
import { StorefrontLayout } from '../layouts/StorefrontLayout';
import { ProductPage } from '../pages/ProductPage';

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<StorefrontLayout />}>
        <Route index element={<p>Select a product to get started.</p>} />
        <Route path="products/1" element={<ProductPage />} />
        <Route path="*" element={null} />
      </Route>
    </Routes>
  );
}

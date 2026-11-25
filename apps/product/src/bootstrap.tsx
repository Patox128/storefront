import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { CartProvider } from '@storefront/shared';
import { App } from './App';

const container = document.getElementById('root');
if (!container) throw new Error('#root element not found');

createRoot(container).render(
  <StrictMode>
    <CartProvider>
      <App />
    </CartProvider>
  </StrictMode>,
);

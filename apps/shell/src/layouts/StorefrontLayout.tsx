import { NavLink, Outlet } from 'react-router';
import { ProviderBoundary } from '../components/ProviderBoundary';
import { lazyProvider } from '../mf';

const CartCounter = lazyProvider('checkout', 'CartCounter');

export function StorefrontLayout() {
  return (
    <div className="storefront-shell m-2 flex min-h-[calc(100dvh-1rem)] flex-col rounded-2xl border-2 border-dashed border-slate-500">
      <header className="storefront-masthead rounded-t-[14px]">
        <div className="storefront-masthead__inner storefront-frame">
          <div className="storefront-wordmark">
            <svg
              aria-hidden="true"
              viewBox="0 0 32 32"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 24 13 8l7 11 3-5 6 10H3Zm6-9 4 3 4-3" />
            </svg>
            <div>
              <h1>Trail Store</h1>
              <p>Shell · Microfrontend demo</p>
            </div>
          </div>
          <nav aria-label="Storefront" className="storefront-nav">
            <NavLink end to="/">
              Catalog
            </NavLink>
          </nav>
          <div className="storefront-cart rounded-lg border-2 border-dashed border-blue-300 px-3 py-2 text-sm font-semibold tabular-nums">
            <p className="text-xs font-bold tracking-wide text-blue-200">
              MFE Checkout
            </p>
            <ProviderBoundary name="checkout">
              <CartCounter />
            </ProviderBoundary>
          </div>
        </div>
      </header>
      <main className="storefront-main storefront-frame flex-1">
        <Outlet />
      </main>
    </div>
  );
}

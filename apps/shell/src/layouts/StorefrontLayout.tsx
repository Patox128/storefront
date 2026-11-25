import { Link, Outlet } from 'react-router';
import { ProviderBoundary } from '../components/ProviderBoundary';
import { lazyProvider } from '../mf';

const CartCounter = lazyProvider('checkout', 'CartCounter');

export function StorefrontLayout() {
  return (
    <>
      <header className="bg-slate-900 text-white">
        <div className="mx-auto max-w-5xl px-6 py-4">
          <div className="flex items-center justify-between gap-4">
            <h1 className="text-2xl font-bold">shell</h1>
            <div className="rounded-lg border-2 border-dashed border-blue-300 px-3 py-1">
              <p className="text-xs font-bold tracking-wide text-blue-200">
                MFE Checkout
              </p>
              <ProviderBoundary name="checkout">
                <CartCounter />
              </ProviderBoundary>
            </div>
          </div>
          <nav className="mt-2 flex gap-4">
            <Link className="underline" to="/">
              Home
            </Link>
            <Link className="underline" to="/products/1">
              Product 1
            </Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-6 py-8">
        <Outlet />
      </main>
    </>
  );
}

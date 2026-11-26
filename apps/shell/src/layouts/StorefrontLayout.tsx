import { Link, Outlet } from 'react-router';
import { ProviderBoundary } from '../components/ProviderBoundary';
import { lazyProvider } from '../mf';

const CartCounter = lazyProvider('checkout', 'CartCounter');

export function StorefrontLayout() {
  return (
    <div className="m-2 flex min-h-[calc(100dvh-1rem)] flex-col border-2 border-dashed border-slate-500">
      <header className="bg-slate-900 text-white">
        <div className="mx-auto max-w-5xl px-6 py-4">
          <div className="flex items-center justify-between gap-4">
            <h1 className="text-2xl font-bold">Shell</h1>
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
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-8">
        <Outlet />
      </main>
    </div>
  );
}

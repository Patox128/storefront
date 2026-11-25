import { Component, Suspense, type ReactNode } from 'react';
import { Link, Route, Routes } from 'react-router';
import { lazyProvider } from './mf';

// ProviderBoundary catches the lazy() rejection that fires when a provider's
// remoteEntry.js can't be fetched (provider not running, network error,
// etc.). Without it any one missing provider unmounts the whole consumer
// tree. React has no built-in functional error boundary so this is a class.
class ProviderBoundary extends Component<
  { children: ReactNode; name: string },
  { error: Error | null }
> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  render() {
    if (this.state.error) {
      return (
        <div role="alert">
          <p>
            Provider &quot;{this.props.name}&quot; unavailable:{' '}
            {this.state.error.message}
          </p>
        </div>
      );
    }
    return (
      <Suspense fallback={<p>Loading {this.props.name}...</p>}>
        {this.props.children}
      </Suspense>
    );
  }
}

const ProviderProduct = lazyProvider('product', 'App');
const ProviderInspire = lazyProvider('inspire', 'App');
const CartCounter = lazyProvider('checkout', 'CartCounter');

function ProductPage() {
  return (
    <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2">
      <ProviderBoundary name="product">
        <ProviderProduct />
      </ProviderBoundary>
      <ProviderBoundary name="inspire">
        <ProviderInspire />
      </ProviderBoundary>
    </div>
  );
}

export function App() {
  return (
    <>
      <header className="bg-slate-900 text-white">
        <div className="mx-auto max-w-5xl px-6 py-4">
          <div className="flex items-center justify-between gap-4">
            <h1 className="text-2xl font-bold">shell</h1>
            <ProviderBoundary name="checkout">
              <CartCounter />
            </ProviderBoundary>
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
        <Routes>
          <Route path="/" element={<p>Select a product to get started.</p>} />
          <Route path="/products/1" element={<ProductPage />} />
        </Routes>
      </main>
    </>
  );
}

export default App;

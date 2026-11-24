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
const ProviderCheckout = lazyProvider('checkout', 'App');

function ProductPage() {
  return (
    <>
      <ProviderBoundary name="product">
        <ProviderProduct />
      </ProviderBoundary>
      <ProviderBoundary name="inspire">
        <ProviderInspire />
      </ProviderBoundary>
      <ProviderBoundary name="checkout">
        <ProviderCheckout />
      </ProviderBoundary>
    </>
  );
}

export function App() {
  return (
    <>
      <header>
        <h1>shell</h1>
        <nav>
          <Link to="/">Home</Link>{' | '}
          <Link to="/products/1">Product 1</Link>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<p>Select a product to get started.</p>} />
          <Route path="/products/1" element={<ProductPage />} />
        </Routes>
      </main>
    </>
  );
}

export default App;

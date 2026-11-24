import { Suspense } from 'react';
import { BuyButton } from './checkout';
import './styles.css';

// Exposed by the federation plugin as 'product/App'.
// Consumers render it lazily via `lazyProvider('product', 'App')`.
export function App() {
  return (
    <section
      className="rounded-xl bg-emerald-50 p-6 text-emerald-950"
      data-testid="product"
    >
      <h2 className="m-0 text-2xl font-bold">Hello from product</h2>
      <div className="mt-4">
        <Suspense fallback={<p>Loading checkout...</p>}>
          <BuyButton />
        </Suspense>
      </div>
    </section>
  );
}

export default App;

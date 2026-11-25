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
      <svg
        className="block w-full rounded-lg bg-emerald-100"
        viewBox="0 0 360 200"
        role="img"
        aria-label="Illustration of a dark green backpack"
      >
        <circle cx="180" cy="100" r="74" fill="#a7f3d0" />
        <path
          d="M162 64v-9a18 18 0 0 1 36 0v9"
          fill="none"
          stroke="#064e3b"
          strokeWidth="8"
        />
        <rect x="126" y="58" width="108" height="112" rx="24" fill="#065f46" />
        <rect x="140" y="112" width="80" height="44" rx="12" fill="#047857" />
        <path d="M151 123h58" stroke="#a7f3d0" strokeWidth="3" />
      </svg>
      <h2 className="mt-4 mb-0 text-2xl font-bold">Trail Backpack</h2>
      <p className="mt-2 mb-0">
        A lightweight 20-liter backpack with a padded laptop sleeve and an
        easy-access front pocket.
      </p>
      <p className="mt-3 mb-0 text-xl font-semibold">US$ 49.00</p>
      <div className="mt-4">
        <Suspense fallback={<p>Loading checkout...</p>}>
          <BuyButton />
        </Suspense>
      </div>
    </section>
  );
}

export default App;

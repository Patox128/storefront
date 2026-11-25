import { Suspense } from 'react';
import { BuyButton } from './checkout';
import './styles.css';

const backpackPhoto = new URL('./assets/trail-backpack.png', import.meta.url)
  .href;

// Exposed by the federation plugin as 'product/App'.
// Consumers render it lazily via `lazyProvider('product', 'App')`.
export function App() {
  return (
    <section
      className="rounded-xl bg-emerald-50 p-6 text-emerald-950"
      data-testid="product"
    >
      <figure className="m-0">
        <img
          className="block h-64 w-full rounded-lg bg-emerald-100 object-contain"
          src={backpackPhoto}
          alt="Green backpack with a front pocket"
          width={500}
          height={742}
        />
        <figcaption className="mt-1 text-xs">
          Photo:{' '}
          <a
            className="underline"
            href="https://commons.wikimedia.org/wiki/File:Green_backpack.png"
          >
            Taylor
          </a>
          {' · '}
          <a className="underline" href="https://creativecommons.org/licenses/by-sa/4.0/">
            CC BY-SA 4.0
          </a>
        </figcaption>
      </figure>
      <h2 className="mt-4 mb-0 text-2xl font-bold">Trail Backpack</h2>
      <p className="mt-2 mb-0">
        A lightweight 20-liter backpack with a padded laptop sleeve and an
        easy-access front pocket.
      </p>
      <p className="mt-3 mb-0 text-xl font-semibold">US$ 49.00</p>
      <div className="mt-4 rounded-lg border-2 border-dashed border-blue-700 p-3">
        <p className="mt-0 mb-2 text-xs font-bold tracking-wide text-blue-800">
          MFE Checkout
        </p>
        <Suspense fallback={<p>Loading checkout...</p>}>
          <BuyButton />
        </Suspense>
      </div>
    </section>
  );
}

export default App;

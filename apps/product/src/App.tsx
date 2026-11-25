import { Suspense } from 'react';
import { BuyButton } from './checkout';
import { products } from './productData';
import './styles.css';

const backpackPhoto = new URL('./assets/trail-backpack.png', import.meta.url)
  .href;

// Exposed by the federation plugin as 'product/App'.
// Consumers render it lazily via `lazyProvider('product', 'App')`.
export function App({ productId = '1' }: { productId?: string }) {
  const product = products.find(({ id }) => id === productId);
  if (!product) return <p role="status">Product not found.</p>;

  return (
    <section
      className="rounded-xl bg-emerald-50 p-6 text-emerald-950"
      data-testid="product"
    >
      {product.id === '1' && (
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
            <a
              className="underline"
              href="https://creativecommons.org/licenses/by-sa/4.0/"
            >
              CC BY-SA 4.0
            </a>
          </figcaption>
        </figure>
      )}
      <h2 className="mt-4 mb-0 text-2xl font-bold">{product.name}</h2>
      <p className="mt-2 mb-0">{product.description}</p>
      <p className="mt-3 mb-0 text-xl font-semibold">{product.price}</p>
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

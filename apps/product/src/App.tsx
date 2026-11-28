import { Suspense } from 'react';
import { BuyButton } from './checkout';
import { products } from './productData';
import './styles.css';

// Exposed by the federation plugin as 'product/App'.
// Consumers render it lazily via `lazyProvider('product', 'App')`.
export function App({ productId = '1' }: { productId?: string }) {
  const product = products.find(({ id }) => id === productId);
  if (!product) return <p role="status">Product not found.</p>;

  return (
    <section
      className="product-detail rounded-xl p-4 sm:p-6"
      data-testid="product"
    >
      <h2 className="product-detail__title m-0 font-bold tracking-tight">
        {product.name}
      </h2>
      <figure className="mx-0 mt-4 mb-0">
        <img
          className="block aspect-square max-h-80 w-full rounded-xl bg-white object-contain p-3 box-border"
          src={product.photo.src}
          alt={product.photo.alt}
        />
        <figcaption className="product-detail__caption mt-2 text-xs leading-relaxed">
          Photo:{' '}
          <a
            className="rounded-sm text-emerald-900 underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
            href={product.photo.source}
          >
            {product.photo.author}
          </a>
          {' · '}
          <a
            className="rounded-sm text-emerald-900 underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
            href={product.photo.licenseUrl}
          >
            {product.photo.license}
          </a>
          {product.photo.note && ` · ${product.photo.note}`}
        </figcaption>
      </figure>
      <p className="mt-4 mb-0 max-w-prose leading-relaxed">
        {product.description}
      </p>
      <p className="mt-3 mb-0 text-2xl font-bold tabular-nums">
        {product.price}
      </p>
      <div className="product-detail__checkout mt-5 rounded-lg border-2 border-dashed border-blue-700 p-3">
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

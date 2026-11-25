import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { ProviderBoundary } from '../components/ProviderBoundary';
import { lazyProvider } from '../mf';

const Catalog = lazyProvider<{
  renderProductLink: (id: string, name: string) => ReactNode;
}>('product', 'Catalog');

export function CatalogPage() {
  return (
    <div className="rounded-xl border-2 border-dashed border-orange-600 p-2">
      <p className="mb-2 px-2 text-xs font-bold tracking-wide text-orange-800">
        MFE Product
      </p>
      <ProviderBoundary name="product">
        <Catalog
          renderProductLink={(id, name) => (
            <Link className="font-semibold underline" to={`/product/${id}`}>
              {name}
            </Link>
          )}
        />
      </ProviderBoundary>
    </div>
  );
}

import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { ProviderBoundary } from '../components/ProviderBoundary';
import { lazyProvider } from '../mf';

const Catalog = lazyProvider<{
  renderProductLink: (id: string, name: string) => ReactNode;
  renderFeaturedProductLink?: (id: string, label: string) => ReactNode;
}>('product', 'Catalog');

function renderProductLink(
  id: string,
  label: string,
  accessibleLabel?: string,
) {
  return (
    <Link
      className="storefront-product-link"
      aria-label={accessibleLabel}
      to={`/product/${id}`}
    >
      {label}
      <svg
        aria-hidden="true"
        className="size-4 shrink-0"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 8h10m-4-4 4 4-4 4" />
      </svg>
    </Link>
  );
}

export function CatalogPage() {
  return (
    <div className="storefront-provider rounded-xl border-2 border-dashed border-orange-600 p-2">
      <p className="storefront-provider__label px-2 text-xs font-bold tracking-wide text-orange-800">
        MFE Product
      </p>
      <ProviderBoundary name="product">
        <Catalog
          renderProductLink={(id, name) =>
            renderProductLink(id, name, `View ${name} details`)
          }
          renderFeaturedProductLink={(id, label) =>
            renderProductLink(id, label)
          }
        />
      </ProviderBoundary>
    </div>
  );
}

import { useParams } from 'react-router';
import { ProviderBoundary } from '../components/ProviderBoundary';
import { lazyProvider } from '../mf';

const ProviderProduct = lazyProvider<{ productId?: string }>('product', 'App');
const ProviderInspire = lazyProvider('inspire', 'App');

export function ProductPage() {
  const { id } = useParams();

  return (
    <div className="storefront-detail-grid grid items-start gap-4 md:gap-6">
      <div className="storefront-provider min-w-0 rounded-xl border-2 border-dashed border-orange-600 p-2">
        <p className="storefront-provider__label px-2 text-xs font-bold tracking-wide text-orange-800">
          MFE Product
        </p>
        <ProviderBoundary name="product">
          <ProviderProduct key={id} productId={id} />
        </ProviderBoundary>
      </div>
      <div className="storefront-provider min-w-0 rounded-xl border-2 border-dashed border-green-700 p-2">
        <p className="storefront-provider__label px-2 text-xs font-bold tracking-wide text-green-800">
          MFE Inspire
        </p>
        <ProviderBoundary name="inspire">
          <ProviderInspire />
        </ProviderBoundary>
      </div>
    </div>
  );
}

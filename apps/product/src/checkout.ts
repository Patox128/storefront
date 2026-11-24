import { lazy, type ComponentType } from 'react';
import { loadRemote, registerRemotes } from '@module-federation/enhanced/runtime';

function CheckoutUnavailable() {
  return 'Checkout is unavailable.';
}

export const BuyButton = lazy(async () => {
  try {
    registerRemotes([
      {
        name: 'checkout',
        entry: 'http://localhost:8103/remoteEntry.js',
      },
    ]);
    const remote = await loadRemote<{ default: ComponentType }>(
      'checkout/BuyButton',
    );
    return remote ?? { default: CheckoutUnavailable };
  } catch {
    return { default: CheckoutUnavailable };
  }
});

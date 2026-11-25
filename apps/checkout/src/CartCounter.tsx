import { useSyncExternalStore } from 'react';
import { getCartCount, subscribeToCart } from './cart';

export default function CartCounter() {
  const count = useSyncExternalStore(subscribeToCart, getCartCount);
  return <span role="status">Cart: {count}</span>;
}

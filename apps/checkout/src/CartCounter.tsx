import { useCart } from '@storefront/shared';

export default function CartCounter() {
  const { count } = useCart();
  return <span role="status">Cart: {count}</span>;
}

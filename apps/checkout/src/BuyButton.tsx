import { useCart } from '@storefront/shared';
import './styles.css';

export default function BuyButton() {
  const { addToCart } = useCart();

  return (
    <button
      className="cursor-pointer rounded-md border border-solid border-emerald-800 bg-emerald-800 px-4 py-2 font-sans text-sm font-semibold text-white hover:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
      type="button"
      onClick={addToCart}
    >
      Add to cart
    </button>
  );
}

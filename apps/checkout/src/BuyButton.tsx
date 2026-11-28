import { useCart } from '@storefront/shared';
import './styles.css';

export default function BuyButton() {
  const { addToCart } = useCart();

  return (
    <button
      className="checkout-buy box-border inline-flex min-h-11 w-full cursor-pointer items-center justify-center rounded-lg border border-solid border-emerald-800 bg-emerald-800 px-4 py-2 text-center font-sans text-sm font-semibold text-white hover:bg-emerald-900 active:bg-emerald-950 motion-safe:duration-125 motion-safe:transition-[transform] motion-safe:ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800 sm:w-auto"
      type="button"
      onClick={addToCart}
    >
      Add to cart
    </button>
  );
}

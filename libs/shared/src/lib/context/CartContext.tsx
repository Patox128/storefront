import { createContext, useContext, useState, type ReactNode } from 'react';

type CartContextValue = {
  count: number;
  addToCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [count, setCount] = useState(0);

  const addToCart = () => {
    setCount((currentCount) => currentCount + 1);
  };

  return <CartContext value={{ count, addToCart }}>{children}</CartContext>;
};

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) {
    throw new Error('useCart must be used within a CartProvider.');
  }
  return cart;
}

let count = 0;
const listeners = new Set<() => void>();

export function addToCart() {
  count += 1;
  for (const listener of listeners) listener();
}

export function getCartCount() {
  return count;
}

export function subscribeToCart(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

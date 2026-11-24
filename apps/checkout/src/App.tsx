// Exposed by the federation plugin as 'checkout/App'.
// Consumers render it lazily via `lazyProvider('checkout', 'App')`.
export function App() {
  return (
    <section data-testid="checkout">
      <h1>Hello from checkout</h1>
    </section>
  );
}

export default App;

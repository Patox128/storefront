// Exposed by the federation plugin as 'product/App'.
// Consumers render it lazily via `lazyProvider('product', 'App')`.
export function App() {
  return (
    <section data-testid="product">
      <h1>Hello from product</h1>
    </section>
  );
}

export default App;

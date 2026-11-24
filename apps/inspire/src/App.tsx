// Exposed by the federation plugin as 'inspire/App'.
// Consumers render it lazily via `lazyProvider('inspire', 'App')`.
export function App() {
  return (
    <section data-testid="inspire">
      <h1>Hello from inspire</h1>
    </section>
  );
}

export default App;

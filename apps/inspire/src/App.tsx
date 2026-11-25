import './styles.css';

const recommendations = [
  {
    name: 'Metal Water Bottle',
    price: 'US$ 18.00',
    image: new URL('./assets/metal-water-bottles.jpg', import.meta.url).href,
    alt: 'Two reusable metal water bottles',
  },
  {
    name: 'LED Headlamp',
    price: 'US$ 24.00',
    image: new URL('./assets/headlamp.jpg', import.meta.url).href,
    alt: 'LED headlamp with an adjustable strap',
  },
];

// Exposed by the federation plugin as 'inspire/App'.
export function App() {
  return (
    <section className="inspire-recommendations" data-testid="inspire">
      <h2>Related products</h2>
      <ul>
        {recommendations.map(({ name, price, image, alt }) => (
          <li key={name}>
            <img src={image} alt={alt} />
            <div>
              <h3>{name}</h3>
              <p>{price}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default App;

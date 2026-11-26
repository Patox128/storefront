import './styles.css';

const recommendations = [
  {
    name: 'Metal Water Bottle',
    price: 'US$ 18.00',
    image: new URL('./assets/metal-water-bottle.jpg', import.meta.url).href,
    alt: 'Black metal water bottle with a stainless steel lid',
    author: 'Gannu03',
    source: 'https://commons.wikimedia.org/wiki/File:Stainless_Steel_Water_Bottle.jpg',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  {
    name: 'LED Headlamp',
    price: 'US$ 24.00',
    image: new URL('./assets/headlamp.jpg', import.meta.url).href,
    alt: 'LED headlamp with an adjustable strap',
    author: 'Multimotyl (Jiří Dobrý)',
    source: 'https://commons.wikimedia.org/wiki/File:Petzl_tikka_xp.jpg',
    license: 'CC BY 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
  },
];

// Exposed by the federation plugin as 'inspire/App'.
export function App() {
  return (
    <section className="inspire-recommendations" data-testid="inspire">
      <h2>Related products</h2>
      <ul>
        {recommendations.map(({ name, price, image, alt, author, source, license, licenseUrl }) => (
          <li key={name}>
            <img src={image} alt={alt} />
            <div>
              <h3>{name}</h3>
              <p>{price}</p>
              <small>
                <a href={source}>{author}</a>
                {' · '}
                <a href={licenseUrl}>{license}</a>
              </small>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default App;

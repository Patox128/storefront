import { useId, type ReactNode } from 'react';
import { products } from './productData';
import './styles.css';

export default function Catalog({
  renderProductLink,
  renderFeaturedProductLink,
}: {
  renderProductLink: (id: string, name: string) => ReactNode;
  renderFeaturedProductLink?: (id: string, label: string) => ReactNode;
}) {
  const coverTitle = useId();
  const catalogTitle = useId();
  const featured = products.find(({ id }) => id === '1');

  return (
    <>
      {featured && (
        <section className="product-cover" aria-labelledby={coverTitle}>
          <div className="product-cover__print">
            <img src={featured.photo.src} alt={featured.photo.alt} />
          </div>
          <div className="product-cover__ticket">
            <h2 id={coverTitle}>{featured.name}</h2>
            <p>{featured.price}</p>
            <div className="product-cover__action">
              {renderFeaturedProductLink
                ? renderFeaturedProductLink(
                    featured.id,
                    `View ${featured.name} details`,
                  )
                : renderProductLink(featured.id, featured.name)}
            </div>
          </div>
        </section>
      )}
      <section className="product-catalog" aria-labelledby={catalogTitle}>
        <h2 id={catalogTitle}>Products</h2>
        <ul className="product-catalog__grid" role="list">
          {products.map(({ id, name, price, photo }) => (
            <li key={id} className="product-catalog__item">
              <img src={photo.src} alt="" loading="lazy" />
              <div className="product-catalog__info">
                {renderProductLink(id, name)}
                <p>{price}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

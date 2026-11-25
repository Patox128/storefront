import type { ReactNode } from 'react';
import { products } from './productData';
import './styles.css';

export default function Catalog({
  renderProductLink,
}: {
  renderProductLink: (id: string, name: string) => ReactNode;
}) {
  return (
    <section className="rounded-xl bg-emerald-50 p-6 text-emerald-950">
      <h2 className="m-0 text-2xl font-bold">Products</h2>
      <ul className="mt-4 grid list-none gap-3 p-0">
        {products.map(({ id, name, price }) => (
          <li key={id} className="rounded-lg bg-white p-4">
            {renderProductLink(id, name)}
            <p className="mt-1 mb-0 text-sm">{price}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

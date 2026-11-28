import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import Catalog from './Catalog';
import { products } from './productData';

afterEach(cleanup);

function renderLink(id: string, label: string) {
  return <a href={`/product/${id}`}>{label}</a>;
}

function renderCatalog(withFeaturedRenderer = true) {
  return render(
    <Catalog
      renderProductLink={renderLink}
      renderFeaturedProductLink={withFeaturedRenderer ? renderLink : undefined}
    />,
  );
}

it('leads with the featured backpack photo, price, and product-detail link', () => {
  renderCatalog();
  const [backpack] = products;
  const cover = screen.getByRole('region', { name: backpack.name });
  const catalog = screen.getByRole('region', { name: 'Products' });

  expect(
    Boolean(
      cover.compareDocumentPosition(catalog) & Node.DOCUMENT_POSITION_FOLLOWING,
    ),
  ).toBe(true);
  expect(
    within(cover).getByRole('heading', { name: backpack.name }),
  ).toBeTruthy();
  expect(
    within(cover)
      .getByRole('img', { name: backpack.photo.alt })
      .getAttribute('src'),
  ).toBe(backpack.photo.src);
  expect(within(cover).getByText(backpack.price)).toBeTruthy();
  const label = 'View Trail Backpack details';
  const link = within(cover).getByRole('link', { name: label });
  expect(link.textContent).toBe(label);
  expect(link.getAttribute('href')).toBe(`/product/${backpack.id}`);
});

it('preserves the featured link for callers using only the original renderer', () => {
  renderCatalog(false);
  const [backpack] = products;
  const cover = screen.getByRole('region', { name: backpack.name });
  const link = within(cover).getByRole('link', { name: backpack.name });
  expect(link.textContent).toBe(backpack.name);
  expect(link.getAttribute('href')).toBe(`/product/${backpack.id}`);
});

it('preserves the full catalog and its existing product links and prices', () => {
  renderCatalog();
  const entries = within(screen.getByRole('list')).getAllByRole('listitem');

  expect(entries).toHaveLength(products.length);
  products.forEach(({ id, name, price }, index) => {
    const entry = within(entries[index]);
    expect(entry.getByRole('link', { name }).getAttribute('href')).toBe(
      `/product/${id}`,
    );
    expect(entry.getByText(price)).toBeTruthy();
  });
});

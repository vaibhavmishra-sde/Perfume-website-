'use client';

import { useEffect, useState } from 'react';
import ProductCard from './ProductCard';

type Product = Parameters<typeof ProductCard>[0]['product'];
type Option = { name: string; slug: string };
type Filters = { brands: Option[]; categories: Option[]; families: Option[] };
type ResponseData = { products: Product[]; total: number; page: number; pages: number; filters: Filters };

const concentrations = ['Eau de Parfum', 'Eau de Toilette', 'Parfum', 'Attar'];
const sizes = ['10', '30', '50', '75', '100'];

export default function ShopBrowser() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filters, setFilters] = useState<Filters>({ brands: [], categories: [], families: [] });
  const [meta, setMeta] = useState({ total: 0, page: 1, pages: 1 });
  const [loading, setLoading] = useState(true);
  const [params, setParams] = useState(() => new URLSearchParams(typeof window === 'undefined' ? '' : window.location.search));

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetch(`/api/products?${params.toString()}`)
      .then((response) => response.ok ? response.json() as Promise<ResponseData> : Promise.reject(new Error('Catalog unavailable')))
      .then((data) => { if (active) { setProducts(data.products); setFilters(data.filters); setMeta({ total: data.total, page: data.page, pages: data.pages }); } })
      .catch(() => { if (active) setProducts([]); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [params]);

  const setFilter = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value); else next.delete(key);
    if (key !== 'page') next.delete('page');
    setParams(next);
    window.history.replaceState({}, '', `/shop${next.toString() ? `?${next.toString()}` : ''}`);
  };

  return <div className="shop-shell">
    <aside className="filter-sidebar">
      <p className="eyebrow">Refine</p>
      <label>Search<input value={params.get('search') ?? ''} onChange={(event) => setFilter('search', event.target.value)} placeholder="Name, notes, brand" /></label>
      <label>Brand<select value={params.get('brand') ?? ''} onChange={(event) => setFilter('brand', event.target.value)}><option value="">All brands</option>{filters.brands.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}</select></label>
      <label>Category<select value={params.get('category') ?? ''} onChange={(event) => setFilter('category', event.target.value)}><option value="">All categories</option>{filters.categories.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}</select></label>
      <label>Fragrance family<select value={params.get('family') ?? ''} onChange={(event) => setFilter('family', event.target.value)}><option value="">All families</option>{filters.families.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}</select></label>
      <div className="filter-pair"><label>Min price<input type="number" min="0" value={params.get('minPrice') ?? ''} onChange={(event) => setFilter('minPrice', event.target.value)} placeholder="₹" /></label><label>Max price<input type="number" min="0" value={params.get('maxPrice') ?? ''} onChange={(event) => setFilter('maxPrice', event.target.value)} placeholder="₹" /></label></div>
      <label>Concentration<select value={params.get('concentration') ?? ''} onChange={(event) => setFilter('concentration', event.target.value)}><option value="">All concentrations</option>{concentrations.map((item) => <option key={item}>{item}</option>)}</select></label>
      <label>Size<select value={params.get('size') ?? ''} onChange={(event) => setFilter('size', event.target.value)}><option value="">All sizes</option>{sizes.map((item) => <option key={item} value={item}>{item} ml</option>)}</select></label>
      <div className="filter-pair"><label>Min rating<select value={params.get('minRating') ?? ''} onChange={(event) => setFilter('minRating', event.target.value)}><option value="">Any rating</option><option value="4">4★ & up</option><option value="4.5">4.5★ & up</option></select></label><label>Discount<select value={params.get('discount') ?? ''} onChange={(event) => setFilter('discount', event.target.value)}><option value="">Any offer</option><option value="10">10% & up</option><option value="20">20% & up</option><option value="30">30% & up</option></select></label></div>
      <label className="filter-check"><input type="checkbox" checked={params.get('available') === 'true'} onChange={(event) => setFilter('available', event.target.checked ? 'true' : '')} /> In stock only</label>
      <label>Sort<select value={params.get('sort') ?? 'relevance'} onChange={(event) => setFilter('sort', event.target.value)}><option value="relevance">Relevance</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="rating">Rating</option><option value="newest">Newest</option><option value="discount">Discount</option></select></label>
    </aside>
    <section className="shop-results">
      <div className="shop-heading"><div><p className="eyebrow">The marketplace</p><h1>Find your signature.</h1></div><span>{meta.total} discoveries</span></div>
      {loading ? <div className="shop-empty">Loading the collection…</div> : products.length === 0 ? <div className="shop-empty">No fragrances match your filters.</div> : <><div className="product-grid">{products.map((product) => <ProductCard key={product.id} product={product} />)}</div><div className="shop-pagination"><button disabled={meta.page <= 1} onClick={() => setFilter('page', String(meta.page - 1))}>Previous</button><span>Page {meta.page} of {meta.pages}</span><button disabled={meta.page >= meta.pages} onClick={() => setFilter('page', String(meta.page + 1))}>Next</button></div></>}
    </section>
  </div>;
}

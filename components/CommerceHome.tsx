'use client';

import { useEffect, useState } from 'react';
import ProductCard from './ProductCard';
type Product = Parameters<typeof ProductCard>[0]['product'];
export default function CommerceHome() { const [products, setProducts] = useState<Product[]>([]); useEffect(() => { fetch('/api/products?sort=rating&pageSize=4').then((response) => response.ok ? response.json() : null).then((data) => data && setProducts(data.products)).catch(() => undefined); }, []); return <section className="commerce-home section-pad"><div className="section-heading"><p className="eyebrow">The marketplace</p><h2>Discover your<br /><em>next signature.</em></h2></div><div className="commerce-links"><a href="/shop">Shop all fragrances <span>↗</span></a><a href="/shop?category=gift-sets">Gift sets <span>↗</span></a><a href="/shop?discount=20">Offers <span>↗</span></a></div>{products.length > 0 && <div className="product-grid home-products">{products.map((product) => <ProductCard key={product.id} product={product} />)}</div>}</section>; }

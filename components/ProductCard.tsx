'use client';

import { useCart } from './CartProvider';

type Product = { id: string; slug: string; name: string; ratingAverage: number; ratingCount: number; discountPercent: number; brand: { name: string }; variants: { price: number; mrp: number; stock: number }[]; images: { url: string; alt: string }[] };

export default function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const variant = product.variants[0];
  const checkoutReady = product.brand.name === 'Maison Aura';
  const fragrance = { id: product.id, name: product.name, slug: product.slug, index: '00', tagline: product.brand.name, description: '', top: [], heart: [], base: [], palette: ['#a98b7a', '#231b18', '#eee5d9'] as [string, string, string], bottle: product.images[0]?.url ?? '/bottles/rose-eternelle.png', background: '', particles: '', price: Number(variant?.price ?? 0), stock: variant?.stock ?? 0 };
  return <article className="product-card"><a href={`/products/${product.slug}`}><div className="product-image"><img src={product.images[0]?.url ?? '/bottles/rose-eternelle.png'} alt={product.images[0]?.alt ?? product.name} /></div><small>{product.brand.name}</small><h3>{product.name}</h3><p className="rating">★ {Number(product.ratingAverage).toFixed(1)} ({product.ratingCount})</p><p className="product-price">₹{Number(variant?.price ?? 0).toLocaleString('en-IN')} <del>₹{Number(variant?.mrp ?? 0).toLocaleString('en-IN')}</del> <b>{product.discountPercent}% off</b></p></a><button className="add-cart" disabled={!variant?.stock || !checkoutReady} onClick={() => add(fragrance)}>{!checkoutReady ? 'Coming soon' : variant?.stock ? 'Quick add' : 'Out of stock'}</button></article>;
}

'use client';

import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { useCart } from './CartProvider';

export default function CartDrawer() {
  const { items, open, setOpen, total, update, remove, clear } = useCart(); const { status } = useSession(); const [message, setMessage] = useState('');
  if (!open) return null;
  const checkout = async () => { if (status !== 'authenticated') { window.location.href = '/account'; return; } const orderItems = items.filter((item) => item.fragrance.id).map((item) => ({ fragranceId: item.fragrance.id!, quantity: item.quantity })); const response = await fetch('/api/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items: orderItems }) }); if (!response.ok) { const result = await response.json().catch(() => null); setMessage(result?.error ?? 'Unable to create order.'); return; } clear(); setOpen(false); window.location.href = '/orders'; };
  return <aside className="cart-drawer" aria-label="Shopping cart"><div className="cart-head"><span className="eyebrow">Your selection</span><button onClick={() => setOpen(false)} aria-label="Close cart">×</button></div>{items.length === 0 ? <p className="cart-empty">Your collection is empty.</p> : <>{items.map(({ fragrance, quantity }) => <div className="cart-item" key={fragrance.slug}><img src={fragrance.bottle} alt="" /><div><strong>{fragrance.name}</strong><small>${fragrance.price}</small><div><button onClick={() => update(fragrance.slug, quantity - 1)}>-</button><span>{quantity}</span><button onClick={() => update(fragrance.slug, quantity + 1)}>+</button><button className="remove-item" onClick={() => remove(fragrance.slug)}>Remove</button></div></div></div>)}<div className="cart-total"><span>Total</span><strong>${total.toFixed(2)}</strong></div><button className="outline-cta" onClick={checkout}>Demo checkout</button><button className="cart-clear" onClick={clear}>Clear selection</button>{message && <p className="form-message">{message}</p>}</>}</aside>;
}

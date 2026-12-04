'use client';

import Script from 'next/script';
import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { useCart } from './CartProvider';

type RazorpayResult = { orderId: string; razorpayOrderId?: string; amount?: number; currency?: string; keyId?: string; paymentMethod?: string; error?: string };
type RazorpayInstance = { open: () => void };
declare global { interface Window { Razorpay?: new (options: Record<string, unknown>) => RazorpayInstance } }

export default function CartDrawer() {
  const { items, open, setOpen, total, update, remove, clear } = useCart();
  const { status } = useSession();
  const [message, setMessage] = useState('');
  if (!open) return null;

  const createCheckout = async (paymentMethod: 'RAZORPAY' | 'COD') => {
    if (status !== 'authenticated') { window.location.href = '/account'; return; }
    setMessage('Preparing your demo checkout…');
    const response = await fetch('/api/checkout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ paymentMethod, items: items.map((item) => ({ fragranceId: item.fragrance.id, quantity: item.quantity })) }) });
    const result = await response.json() as RazorpayResult;
    if (!response.ok) { setMessage(result.error ?? 'Unable to create checkout.'); return; }
    if (paymentMethod === 'COD') { clear(); setMessage(`Order ${result.orderId} placed for cash on delivery.`); return; }
    if (!window.Razorpay || !result.razorpayOrderId || !result.keyId) { setMessage('Razorpay test checkout is not configured.'); return; }
    const checkout = new window.Razorpay({ key: result.keyId, amount: result.amount, currency: result.currency, name: 'MAISON AURA', description: 'Demo fragrance order', order_id: result.razorpayOrderId, handler: () => { clear(); setOpen(false); window.location.href = '/orders?checkout=success'; }, theme: { color: '#6f1f36' } });
    checkout.open();
  };

  return <aside className="cart-drawer" aria-label="Shopping cart"><Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" /><div className="cart-head"><span className="eyebrow">Your selection</span><button onClick={() => setOpen(false)} aria-label="Close cart">×</button></div>{items.length === 0 ? <p className="cart-empty">Your collection is empty.</p> : <><p className="demo-notice">Demo store — no real payments. Razorpay test mode and COD only.</p>{items.map(({ fragrance, quantity }) => <div className="cart-item" key={fragrance.slug}><img src={fragrance.bottle} alt="" /><div><strong>{fragrance.name}</strong><small>₹{fragrance.price}</small><div><button onClick={() => update(fragrance.slug, quantity - 1)}>-</button><span>{quantity}</span><button onClick={() => update(fragrance.slug, quantity + 1)}>+</button><button className="remove-item" onClick={() => remove(fragrance.slug)}>Remove</button></div></div></div>)}<div className="cart-total"><span>Total</span><strong>₹{total.toFixed(2)}</strong></div><button className="outline-cta" onClick={() => createCheckout('RAZORPAY')}>Pay with Razorpay</button><button className="cart-clear" onClick={() => createCheckout('COD')}>Cash on delivery</button><button className="cart-clear" onClick={clear}>Clear selection</button>{message && <p className="form-message">{message}</p>}</>}</aside>;
}

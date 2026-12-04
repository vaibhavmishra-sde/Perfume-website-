'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useSession } from 'next-auth/react';
import type { Fragrance } from '@/lib/fragrances';

export type CartItem = { fragrance: Fragrance; quantity: number };
type CartContextValue = { items: CartItem[]; count: number; total: number; open: boolean; add: (fragrance: Fragrance) => void; remove: (slug: string) => void; update: (slug: string, quantity: number) => void; setOpen: (open: boolean) => void; clear: () => void };
const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]); const [open, setOpen] = useState(false); const { status } = useSession();
  useEffect(() => { if (status !== 'authenticated') return; fetch('/api/cart').then((response) => response.ok ? response.json() : null).then((cart) => { if (cart?.items) setItems(cart.items.map((item: { fragrance: Fragrance; quantity: number }) => ({ fragrance: item.fragrance, quantity: item.quantity }))); }).catch(() => undefined); }, [status]);
  const sync = (fragranceId: string, quantity: number) => { if (status === 'authenticated') fetch('/api/cart', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ fragranceId, quantity }) }).catch(() => undefined); };
  const value = useMemo(() => ({ items, open, count: items.reduce((sum, item) => sum + item.quantity, 0), total: items.reduce((sum, item) => sum + item.quantity * item.fragrance.price, 0), add: (fragrance: Fragrance) => { setItems((current) => { const found = current.find((item) => item.fragrance.slug === fragrance.slug); const quantity = found ? Math.min(found.quantity + 1, fragrance.stock) : 1; sync(fragrance.id!, quantity); return found ? current.map((item) => item.fragrance.slug === fragrance.slug ? { ...item, quantity } : item) : [...current, { fragrance, quantity }]; }); setOpen(true); }, remove: (slug: string) => setItems((current) => current.filter((item) => item.fragrance.slug !== slug)), update: (slug: string, quantity: number) => setItems((current) => current.map((item) => { if (item.fragrance.slug !== slug) return item; const next = Math.max(1, Math.min(quantity, item.fragrance.stock)); sync(item.fragrance.id!, next); return { ...item, quantity: next }; })), setOpen, clear: () => setItems([]) }), [items, open, status]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
export function useCart() { const context = useContext(CartContext); if (!context) throw new Error('useCart must be used inside CartProvider'); return context; }

'use client';

import { createContext, useContext, useMemo, useState } from 'react';
import type { Fragrance } from '@/lib/fragrances';

export type CartItem = { fragrance: Fragrance; quantity: number };
type CartContextValue = { items: CartItem[]; count: number; total: number; open: boolean; add: (fragrance: Fragrance) => void; remove: (slug: string) => void; update: (slug: string, quantity: number) => void; setOpen: (open: boolean) => void; clear: () => void };
const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]); const [open, setOpen] = useState(false);
  const value = useMemo(() => ({ items, open, count: items.reduce((sum, item) => sum + item.quantity, 0), total: items.reduce((sum, item) => sum + item.quantity * item.fragrance.price, 0), add: (fragrance: Fragrance) => { setItems((current) => { const found = current.find((item) => item.fragrance.slug === fragrance.slug); return found ? current.map((item) => item.fragrance.slug === fragrance.slug ? { ...item, quantity: Math.min(item.quantity + 1, fragrance.stock) } : item) : [...current, { fragrance, quantity: 1 }]; }); setOpen(true); }, remove: (slug: string) => setItems((current) => current.filter((item) => item.fragrance.slug !== slug)), update: (slug: string, quantity: number) => setItems((current) => current.map((item) => item.fragrance.slug === slug ? { ...item, quantity: Math.max(1, Math.min(quantity, item.fragrance.stock)) } : item)), setOpen, clear: () => setItems([]) }), [items, open]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
export function useCart() { const context = useContext(CartContext); if (!context) throw new Error('useCart must be used inside CartProvider'); return context; }

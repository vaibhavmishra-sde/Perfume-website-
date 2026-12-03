'use client';

import type { Fragrance } from '@/lib/fragrances';
import { useCart } from './CartProvider';

export default function AddToCartButton({ fragrance }: { fragrance: Fragrance }) { const { add } = useCart(); return <button className="add-cart" onClick={() => add(fragrance)}>Add to selection</button>; }

'use client';

import { useState } from 'react';
import { signIn, useSession } from 'next-auth/react';

export default function WishlistButton({ fragranceId }: { fragranceId?: string }) {
  const { status } = useSession(); const [saved, setSaved] = useState(false); const [busy, setBusy] = useState(false);
  if (!fragranceId) return null;
  const toggle = async () => {
    if (status !== 'authenticated') { await signIn(undefined, { callbackUrl: '/account' }); return; }
    setBusy(true);
    try { const response = await fetch('/api/wishlist', { method: saved ? 'DELETE' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ fragranceId }) }); if (response.ok) setSaved(!saved); } finally { setBusy(false); }
  };
  return <button className={`wishlist-button ${saved ? 'is-saved' : ''}`} aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'} aria-pressed={saved} disabled={busy} onClick={toggle}>{saved ? '♥' : '♡'}</button>;
}

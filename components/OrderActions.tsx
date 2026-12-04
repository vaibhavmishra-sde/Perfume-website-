'use client';

import { useState } from 'react';

export default function OrderActions({ orderId, status }: { orderId: string; status: string }) {
  const [message, setMessage] = useState('');
  const action = async (value: 'cancel' | 'return') => { const response = await fetch(`/api/orders/${orderId}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: value }) }); const result = await response.json(); setMessage(response.ok ? `Order ${value === 'cancel' ? 'cancelled' : 'return requested'}.` : result.error); if (response.ok) window.location.reload(); };
  return <div className="order-actions">{['PENDING', 'CONFIRMED'].includes(status) && <button onClick={() => action('cancel')}>Cancel order</button>}{status === 'DELIVERED' && <button onClick={() => action('return')}>Request return</button>}<a href={`/api/orders/${orderId}/invoice`}>Download invoice</a>{message && <small>{message}</small>}</div>;
}

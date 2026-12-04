import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import OrderActions from '@/components/OrderActions';

const timeline = ['PLACED', 'CONFIRMED', 'PACKED', 'SHIPPED', 'OUT_FOR_DELIVERY', 'DELIVERED'];

export default async function OrdersPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect('/account');
  const orders = await prisma.order.findMany({ where: { userId: session.user.id }, include: { items: { include: { fragrance: true } } }, orderBy: { createdAt: 'desc' } });
  return <main className="orders-page"><a className="wordmark" href="/">MAISON <i>AURA</i></a><div className="orders-content"><p className="eyebrow">Private collection</p><h1>Your orders.</h1>{orders.length === 0 ? <p>No orders yet. Your next scent is waiting.</p> : orders.map((order) => { const current = timeline.indexOf(order.status); return <article className="order-card" key={order.id}><div><span>{order.status.replaceAll('_', ' ')}</span><small>{order.createdAt.toLocaleDateString()}</small></div><strong>₹{Number(order.total).toFixed(2)}</strong><div className="order-timeline">{timeline.map((step, index) => <span className={index <= current ? 'is-complete' : ''} key={step}>{step.replaceAll('_', ' ')}</span>)}</div>{order.items.map((item) => <p key={item.id}>{item.fragrance.name} × {item.quantity}</p>)}<OrderActions orderId={order.id} status={order.status} /></article>; })}</div></main>;
}

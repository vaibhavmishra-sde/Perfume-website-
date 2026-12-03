import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export default async function OrdersPage() { const session = await getServerSession(authOptions); if (!session?.user?.id) redirect('/account'); const orders = await prisma.order.findMany({ where: { userId: session.user.id }, include: { items: { include: { fragrance: true } } }, orderBy: { createdAt: 'desc' } }); return <main className="orders-page"><a className="wordmark" href="/">MAISON <i>AURA</i></a><div className="orders-content"><p className="eyebrow">Private collection</p><h1>Your orders.</h1>{orders.length === 0 ? <p>No orders yet. Your next scent is waiting.</p> : orders.map((order) => <article className="order-card" key={order.id}><div><span>{order.status}</span><small>{order.createdAt.toLocaleDateString()}</small></div><strong>${Number(order.total).toFixed(2)}</strong>{order.items.map((item) => <p key={item.id}>{item.fragrance.name} × {item.quantity}</p>)}</article>)}</div></main>; }

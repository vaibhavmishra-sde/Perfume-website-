import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { z } from 'zod';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { stripe } from '@/lib/stripe';

const checkoutSchema = z.object({ orderId: z.string().cuid() });

export async function POST(request: Request) {
  const session = await getServerSession(authOptions); if (!session?.user?.id) return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
  if (!stripe) return NextResponse.json({ error: 'Stripe demo checkout is not configured.' }, { status: 503 });
  const parsed = checkoutSchema.safeParse(await request.json().catch(() => null)); if (!parsed.success) return NextResponse.json({ error: 'Invalid order.' }, { status: 400 });
  const order = await prisma.order.findFirst({ where: { id: parsed.data.orderId, userId: session.user.id }, include: { items: { include: { fragrance: true } } } });
  if (!order) return NextResponse.json({ error: 'Order not found.' }, { status: 404 });
  if (order.status !== 'PENDING') return NextResponse.json({ error: 'Order is no longer payable.' }, { status: 409 });
  const origin = request.headers.get('origin') ?? process.env.NEXTAUTH_URL ?? 'http://localhost:3000';
  const checkout = await stripe.checkout.sessions.create({ mode: 'payment', line_items: order.items.map((item) => ({ quantity: item.quantity, price_data: { currency: 'usd', unit_amount: Math.round(Number(item.unitPrice) * 100), product_data: { name: item.fragrance.name, description: item.fragrance.tagline } } })), metadata: { orderId: order.id }, success_url: `${origin}/orders?checkout=success`, cancel_url: `${origin}/orders?checkout=cancelled` });
  await prisma.order.update({ where: { id: order.id }, data: { stripeSessionId: checkout.id } });
  return NextResponse.json({ url: checkout.url });
}

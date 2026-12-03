import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { prisma } from '@/lib/prisma';
import { stripe } from '@/lib/stripe';

export async function POST(request: Request) {
  if (!stripe || !process.env.STRIPE_WEBHOOK_SECRET) return NextResponse.json({ error: 'Stripe webhook is not configured.' }, { status: 503 });
  const signature = request.headers.get('stripe-signature'); if (!signature) return NextResponse.json({ error: 'Missing Stripe signature.' }, { status: 400 });
  try {
    const event = stripe.webhooks.constructEvent(await request.text(), signature, process.env.STRIPE_WEBHOOK_SECRET);
    if (event.type === 'checkout.session.completed') { const session = event.data.object as Stripe.Checkout.Session; const orderId = session.metadata?.orderId; if (orderId) await prisma.order.updateMany({ where: { id: orderId, stripeSessionId: session.id }, data: { status: 'PAID' } }); }
    return NextResponse.json({ received: true });
  } catch { return NextResponse.json({ error: 'Invalid webhook signature.' }, { status: 400 }); }
}

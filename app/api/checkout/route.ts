import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { checkoutSchema, calculateCheckout } from '@/lib/checkout';
import { razorpay } from '@/lib/razorpay';

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
  const parsed = checkoutSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'Invalid checkout details.' }, { status: 400 });
  try {
    const result = await calculateCheckout(parsed.data);
    const order = await prisma.$transaction(async (tx) => {
      for (const item of parsed.data.items) {
        const updated = await tx.fragrance.updateMany({ where: { id: item.fragranceId, stock: { gte: item.quantity } }, data: { stock: { decrement: item.quantity } } });
        if (updated.count !== 1) throw new Error('Stock changed. Please review your cart.');
      }
      if (result.couponId) await tx.coupon.update({ where: { id: result.couponId }, data: { usedCount: { increment: 1 } } });
      return tx.order.create({ data: { userId: session.user.id, total: result.total, paymentMethod: parsed.data.paymentMethod, couponId: result.couponId, status: parsed.data.paymentMethod === 'COD' ? 'CONFIRMED' : 'PENDING', items: { create: parsed.data.items.map((item) => ({ fragranceId: item.fragranceId, quantity: item.quantity, unitPrice: result.byId.get(item.fragranceId)!.price })) } } });
    });
    if (parsed.data.paymentMethod === 'COD') return NextResponse.json({ orderId: order.id, paymentMethod: 'COD' }, { status: 201 });
    if (!razorpay) return NextResponse.json({ error: 'Razorpay test checkout is not configured.' }, { status: 503 });
    const paymentOrder = await razorpay.orders.create({ amount: Math.round(Number(result.total) * 100), currency: 'INR', receipt: order.id, notes: { orderId: order.id } });
    await prisma.order.update({ where: { id: order.id }, data: { razorpayOrderId: paymentOrder.id } });
    return NextResponse.json({ orderId: order.id, razorpayOrderId: paymentOrder.id, amount: paymentOrder.amount, currency: paymentOrder.currency, keyId: process.env.RAZORPAY_KEY_ID }, { status: 201 });
  } catch (error) { return NextResponse.json({ error: error instanceof Error ? error.message : 'Unable to create checkout.' }, { status: 409 }); }
}

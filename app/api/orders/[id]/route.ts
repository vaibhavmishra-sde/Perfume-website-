import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { z } from 'zod';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

const actionSchema = z.object({ action: z.enum(['cancel', 'return']) });

export async function PATCH(request: Request, context: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
  const parsed = actionSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'Invalid order action.' }, { status: 400 });
  const order = await prisma.order.findFirst({ where: { id: context.params.id, userId: session.user.id }, include: { items: true } });
  if (!order) return NextResponse.json({ error: 'Order not found.' }, { status: 404 });
  if (parsed.data.action === 'cancel') {
    if (!['PENDING', 'CONFIRMED'].includes(order.status)) return NextResponse.json({ error: 'This order can no longer be cancelled.' }, { status: 409 });
    await prisma.$transaction([prisma.order.update({ where: { id: order.id }, data: { status: 'CANCELLED' } }), ...order.items.map((item) => prisma.fragrance.update({ where: { id: item.fragranceId }, data: { stock: { increment: item.quantity } } }))]);
    return NextResponse.json({ status: 'CANCELLED' });
  }
  if (order.status !== 'DELIVERED') return NextResponse.json({ error: 'Returns open after delivery.' }, { status: 409 });
  return NextResponse.json(await prisma.order.update({ where: { id: order.id }, data: { status: 'RETURN_REQUESTED' } }));
}

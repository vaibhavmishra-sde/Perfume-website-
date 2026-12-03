import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { z } from 'zod';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

const orderSchema = z.object({ items: z.array(z.object({ fragranceId: z.string().cuid(), quantity: z.number().int().min(1).max(20) })).min(1).max(20) });

export async function GET() { const session = await getServerSession(authOptions); if (!session?.user?.id) return NextResponse.json({ error: 'Authentication required.' }, { status: 401 }); const orders = await prisma.order.findMany({ where: { userId: session.user.id }, include: { items: { include: { fragrance: true } } }, orderBy: { createdAt: 'desc' } }); return NextResponse.json(orders); }

export async function POST(request: Request) {
  const session = await getServerSession(authOptions); if (!session?.user?.id) return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
  const parsed = orderSchema.safeParse(await request.json().catch(() => null)); if (!parsed.success) return NextResponse.json({ error: 'Invalid order items.' }, { status: 400 });
  const ids = parsed.data.items.map((item) => item.fragranceId); const fragrances = await prisma.fragrance.findMany({ where: { id: { in: ids } } });
  if (fragrances.length !== new Set(ids).size) return NextResponse.json({ error: 'One or more fragrances were not found.' }, { status: 404 });
  const byId = new Map(fragrances.map((fragrance) => [fragrance.id, fragrance])); let total = 0;
  for (const item of parsed.data.items) { const fragrance = byId.get(item.fragranceId); if (!fragrance || fragrance.stock < item.quantity) return NextResponse.json({ error: `${fragrance?.name ?? 'Item'} is out of stock.` }, { status: 409 }); total += Number(fragrance.price) * item.quantity; }
  const order = await prisma.$transaction(async (tx) => { for (const item of parsed.data.items) await tx.fragrance.update({ where: { id: item.fragranceId }, data: { stock: { decrement: item.quantity } } }); return tx.order.create({ data: { userId: session.user.id, total, items: { create: parsed.data.items.map((item) => ({ fragranceId: item.fragranceId, quantity: item.quantity, unitPrice: byId.get(item.fragranceId)!.price })) } }, include: { items: true } }); });
  return NextResponse.json(order, { status: 201 });
}

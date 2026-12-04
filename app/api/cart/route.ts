import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { z } from 'zod';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

const itemSchema = z.object({ fragranceId: z.string().cuid(), quantity: z.number().int().min(1).max(20) });

async function userId() { return (await getServerSession(authOptions))?.user?.id ?? null; }

export async function GET() {
  const id = await userId();
  if (!id) return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
  const cart = await prisma.cart.findUnique({ where: { userId: id }, include: { items: { include: { fragrance: true } } } });
  return NextResponse.json(cart ?? { items: [] });
}

export async function POST(request: Request) {
  const id = await userId();
  if (!id) return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
  const parsed = itemSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'Invalid cart item.' }, { status: 400 });
  const fragrance = await prisma.fragrance.findUnique({ where: { id: parsed.data.fragranceId } });
  if (!fragrance) return NextResponse.json({ error: 'Fragrance not found.' }, { status: 404 });
  const cart = await prisma.cart.upsert({ where: { userId: id }, create: { userId: id }, update: {} });
  await prisma.cartItem.upsert({ where: { cartId_fragranceId: { cartId: cart.id, fragranceId: parsed.data.fragranceId } }, create: { cartId: cart.id, ...parsed.data }, update: { quantity: parsed.data.quantity } });
  return NextResponse.json(await prisma.cart.findUnique({ where: { id: cart.id }, include: { items: { include: { fragrance: true } } } }), { status: 201 });
}

import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { z } from 'zod';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

const reviewSchema = z.object({ productId: z.string().cuid(), rating: z.number().int().min(1).max(5), title: z.string().trim().max(80).optional(), body: z.string().trim().min(10).max(1000) });

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
  const parsed = reviewSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'Enter a rating and a review of at least 10 characters.' }, { status: 400 });
  const purchased = await prisma.orderItem.findFirst({ where: { fragrance: { product: { id: parsed.data.productId } }, order: { userId: session.user.id, status: 'DELIVERED' } } });
  if (!purchased) return NextResponse.json({ error: 'Reviews are available after delivery.' }, { status: 403 });
  const existing = await prisma.review.findFirst({ where: { productId: parsed.data.productId, userId: session.user.id } });
  if (existing) return NextResponse.json({ error: 'You have already reviewed this fragrance.' }, { status: 409 });
  return NextResponse.json(await prisma.review.create({ data: { ...parsed.data, userId: session.user.id, verified: true, approved: false } }), { status: 201 });
}

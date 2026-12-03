import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

const wishlistSchema = z.object({ fragranceId: z.string().cuid() });

async function sessionUser() { const session = await getServerSession(authOptions); return session?.user?.id; }

export async function GET() {
  const userId = await sessionUser();
  if (!userId) return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
  const items = await prisma.wishlistItem.findMany({ where: { userId }, include: { fragrance: true }, orderBy: { createdAt: 'desc' } });
  return NextResponse.json(items);
}

export async function POST(request: Request) {
  const userId = await sessionUser();
  if (!userId) return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
  const parsed = wishlistSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'Invalid fragrance id.' }, { status: 400 });
  const fragrance = await prisma.fragrance.findUnique({ where: { id: parsed.data.fragranceId }, select: { id: true } });
  if (!fragrance) return NextResponse.json({ error: 'Fragrance not found.' }, { status: 404 });
  const item = await prisma.wishlistItem.upsert({ where: { userId_fragranceId: { userId, fragranceId: fragrance.id } }, update: {}, create: { userId, fragranceId: fragrance.id } });
  return NextResponse.json(item, { status: 201 });
}

export async function DELETE(request: Request) {
  const userId = await sessionUser();
  if (!userId) return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
  const parsed = wishlistSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'Invalid fragrance id.' }, { status: 400 });
  await prisma.wishlistItem.deleteMany({ where: { userId, fragranceId: parsed.data.fragranceId } });
  return NextResponse.json({ ok: true });
}

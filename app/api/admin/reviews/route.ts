import { NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/admin';

const schema = z.object({ reviewId: z.string().cuid(), approved: z.boolean() });
export async function GET() { if (!await requireAdmin()) return NextResponse.json({ error: 'Admin access required.' }, { status: 403 }); return NextResponse.json(await prisma.review.findMany({ include: { product: { select: { name: true } }, user: { select: { name: true, email: true } } }, orderBy: { createdAt: 'desc' } })); }
export async function PATCH(request: Request) { if (!await requireAdmin()) return NextResponse.json({ error: 'Admin access required.' }, { status: 403 }); const parsed = schema.safeParse(await request.json().catch(() => null)); if (!parsed.success) return NextResponse.json({ error: 'Invalid review update.' }, { status: 400 }); return NextResponse.json(await prisma.review.update({ where: { id: parsed.data.reviewId }, data: { approved: parsed.data.approved } })); }

import { NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/admin';

const statusSchema = z.object({ orderId: z.string().cuid(), status: z.enum(['PENDING', 'PAID', 'FULFILLED', 'CANCELLED']) });
export async function GET() { if (!await requireAdmin()) return NextResponse.json({ error: 'Admin access required.' }, { status: 403 }); return NextResponse.json(await prisma.order.findMany({ include: { user: { select: { email: true, name: true } }, items: { include: { fragrance: { select: { name: true } } } } }, orderBy: { createdAt: 'desc' } })); }
export async function PATCH(request: Request) { if (!await requireAdmin()) return NextResponse.json({ error: 'Admin access required.' }, { status: 403 }); const parsed = statusSchema.safeParse(await request.json().catch(() => null)); if (!parsed.success) return NextResponse.json({ error: 'Invalid order status.' }, { status: 400 }); try { return NextResponse.json(await prisma.order.update({ where: { id: parsed.data.orderId }, data: { status: parsed.data.status } })); } catch { return NextResponse.json({ error: 'Order not found.' }, { status: 404 }); } }

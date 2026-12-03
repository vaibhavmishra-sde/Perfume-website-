import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { z } from 'zod';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

const addressSchema = z.object({ label: z.string().trim().min(1).max(30), fullName: z.string().trim().min(2).max(80), phone: z.string().trim().regex(/^[0-9+ -]{8,20}$/), line1: z.string().trim().min(3).max(120), line2: z.string().trim().max(120).optional(), city: z.string().trim().min(2).max(60), state: z.string().trim().min(2).max(60), postalCode: z.string().trim().regex(/^[0-9]{5,6}$/), country: z.string().trim().default('India'), isDefault: z.boolean().default(false) });
async function userId() { const session = await getServerSession(authOptions); return session?.user?.id; }
export async function GET() { const id = await userId(); if (!id) return NextResponse.json({ error: 'Authentication required.' }, { status: 401 }); return NextResponse.json(await prisma.address.findMany({ where: { userId: id }, orderBy: [{ isDefault: 'desc' }, { createdAt: 'desc' }] })); }
export async function POST(request: Request) { const id = await userId(); if (!id) return NextResponse.json({ error: 'Authentication required.' }, { status: 401 }); const parsed = addressSchema.safeParse(await request.json().catch(() => null)); if (!parsed.success) return NextResponse.json({ error: 'Invalid address.' }, { status: 400 }); const address = await prisma.$transaction(async (tx) => { if (parsed.data.isDefault) await tx.address.updateMany({ where: { userId: id }, data: { isDefault: false } }); return tx.address.create({ data: { ...parsed.data, userId: id } }); }); return NextResponse.json(address, { status: 201 }); }

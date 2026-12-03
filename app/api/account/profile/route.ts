import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { z } from 'zod';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

const profileSchema = z.object({ name: z.string().trim().min(2).max(80) });
export async function GET() { const session = await getServerSession(authOptions); if (!session?.user?.id) return NextResponse.json({ error: 'Authentication required.' }, { status: 401 }); return NextResponse.json(await prisma.user.findUnique({ where: { id: session.user.id }, select: { id: true, name: true, email: true, role: true } })); }
export async function PATCH(request: Request) { const session = await getServerSession(authOptions); if (!session?.user?.id) return NextResponse.json({ error: 'Authentication required.' }, { status: 401 }); const parsed = profileSchema.safeParse(await request.json().catch(() => null)); if (!parsed.success) return NextResponse.json({ error: 'Invalid profile.' }, { status: 400 }); return NextResponse.json(await prisma.user.update({ where: { id: session.user.id }, data: { name: parsed.data.name }, select: { id: true, name: true, email: true, role: true } })); }

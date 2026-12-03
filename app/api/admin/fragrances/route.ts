import { NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/admin';

const fragranceSchema = z.object({ slug: z.string().trim().min(1).max(80).regex(/^[a-z0-9-]+$/), name: z.string().trim().min(1).max(120), tagline: z.string().trim().min(1).max(200), description: z.string().trim().min(1).max(1000), topNotes: z.array(z.string().trim().min(1)).min(1).max(10), heartNotes: z.array(z.string().trim().min(1)).min(1).max(10), baseNotes: z.array(z.string().trim().min(1)).min(1).max(10), palette: z.array(z.string().regex(/^#[0-9a-fA-F]{6}$/)).length(3), price: z.number().nonnegative().max(100000), stock: z.number().int().nonnegative().max(100000), bottle: z.string().url().or(z.string().startsWith('/')), background: z.string().url().or(z.string().startsWith('/')), particles: z.string().url().or(z.string().startsWith('/')) });

export async function GET() { if (!await requireAdmin()) return NextResponse.json({ error: 'Admin access required.' }, { status: 403 }); return NextResponse.json(await prisma.fragrance.findMany({ orderBy: { createdAt: 'asc' } })); }
export async function POST(request: Request) { if (!await requireAdmin()) return NextResponse.json({ error: 'Admin access required.' }, { status: 403 }); const parsed = fragranceSchema.safeParse(await request.json().catch(() => null)); if (!parsed.success) return NextResponse.json({ error: 'Invalid fragrance payload.' }, { status: 400 }); try { const fragrance = await prisma.fragrance.create({ data: { ...parsed.data, price: parsed.data.price } }); return NextResponse.json(fragrance, { status: 201 }); } catch { return NextResponse.json({ error: 'Unable to create fragrance.' }, { status: 409 }); } }

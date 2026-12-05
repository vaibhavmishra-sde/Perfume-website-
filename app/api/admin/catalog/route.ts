import { NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/admin';

const entity = z.enum(['brands', 'categories', 'families', 'products', 'coupons']);
const baseSchema = z.object({ entity, id: z.string().cuid().optional(), name: z.string().trim().min(1).max(120).optional(), slug: z.string().trim().regex(/^[a-z0-9-]+$/).optional(), description: z.string().trim().max(1000).optional() });

export async function GET(request: Request) {
  if (!await requireAdmin()) return NextResponse.json({ error: 'Admin access required.' }, { status: 403 });
  const parsed = entity.safeParse(new URL(request.url).searchParams.get('entity') ?? 'brands');
  if (!parsed.success) return NextResponse.json({ error: 'Invalid catalog entity.' }, { status: 400 });
  if (parsed.data === 'brands') return NextResponse.json(await prisma.brand.findMany({ include: { _count: { select: { products: true } } }, orderBy: { name: 'asc' } }));
  if (parsed.data === 'categories') return NextResponse.json(await prisma.category.findMany({ include: { _count: { select: { products: true } } }, orderBy: { name: 'asc' } }));
  if (parsed.data === 'families') return NextResponse.json(await prisma.fragranceFamily.findMany({ include: { _count: { select: { products: true } } }, orderBy: { name: 'asc' } }));
  if (parsed.data === 'products') return NextResponse.json(await prisma.product.findMany({ include: { brand: true, category: true, variants: true }, orderBy: { createdAt: 'desc' } }));
  return NextResponse.json(await prisma.coupon.findMany({ orderBy: { expiresAt: 'desc' } }));
}

export async function POST(request: Request) {
  if (!await requireAdmin()) return NextResponse.json({ error: 'Admin access required.' }, { status: 403 });
  const parsed = baseSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success || !parsed.data.name || !parsed.data.slug) return NextResponse.json({ error: 'Name, slug, and entity are required.' }, { status: 400 });
  try {
    if (parsed.data.entity === 'brands') return NextResponse.json(await prisma.brand.create({ data: { name: parsed.data.name, slug: parsed.data.slug, description: parsed.data.description } }), { status: 201 });
    if (parsed.data.entity === 'categories') return NextResponse.json(await prisma.category.create({ data: { name: parsed.data.name, slug: parsed.data.slug } }), { status: 201 });
    if (parsed.data.entity === 'families') return NextResponse.json(await prisma.fragranceFamily.create({ data: { name: parsed.data.name, slug: parsed.data.slug } }), { status: 201 });
    return NextResponse.json({ error: 'Use the product or coupon-specific payload.' }, { status: 400 });
  } catch { return NextResponse.json({ error: 'Catalog item already exists or is invalid.' }, { status: 409 }); }
}

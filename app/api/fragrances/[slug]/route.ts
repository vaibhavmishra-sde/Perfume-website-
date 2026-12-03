import { NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';

const paramsSchema = z.object({ slug: z.string().trim().min(1).max(100).regex(/^[a-z0-9-]+$/) });

export async function GET(_request: Request, context: { params: { slug: string } }) {
  const parsed = paramsSchema.safeParse(context.params);
  if (!parsed.success) return NextResponse.json({ error: 'Invalid fragrance slug' }, { status: 400 });

  try {
    const fragrance = await prisma.fragrance.findUnique({ where: { slug: parsed.data.slug } });
    if (!fragrance) return NextResponse.json({ error: 'Fragrance not found' }, { status: 404 });
    return NextResponse.json(fragrance);
  } catch {
    return NextResponse.json({ error: 'Unable to load fragrance' }, { status: 500 });
  }
}

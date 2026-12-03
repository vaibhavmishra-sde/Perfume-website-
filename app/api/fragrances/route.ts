import { NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';

const querySchema = z.object({
  slug: z.string().trim().min(1).max(100).optional()
});

export async function GET(request: Request) {
  const parsed = querySchema.safeParse(Object.fromEntries(new URL(request.url).searchParams));
  if (!parsed.success) return NextResponse.json({ error: 'Invalid query parameters' }, { status: 400 });

  try {
    const fragrances = await prisma.fragrance.findMany({
      where: parsed.data.slug ? { slug: parsed.data.slug } : undefined,
      orderBy: { createdAt: 'asc' }
    });
    return NextResponse.json(fragrances);
  } catch {
    return NextResponse.json({ error: 'Unable to load fragrances' }, { status: 500 });
  }
}

import { NextResponse } from 'next/server';
import crypto from 'node:crypto';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';

const schema = z.object({ email: z.string().trim().email().max(254) });
export async function POST(request: Request) { const parsed = schema.safeParse(await request.json().catch(() => null)); if (!parsed.success) return NextResponse.json({ message: 'If an account exists, reset instructions have been prepared.' }); const user = await prisma.user.findUnique({ where: { email: parsed.data.email.toLowerCase() } }); if (!user) return NextResponse.json({ message: 'If an account exists, reset instructions have been prepared.' }); const rawToken = crypto.randomBytes(32).toString('hex'); await prisma.passwordResetToken.create({ data: { userId: user.id, tokenHash: crypto.createHash('sha256').update(rawToken).digest('hex'), expiresAt: new Date(Date.now() + 30 * 60 * 1000) } }); return NextResponse.json({ message: 'If an account exists, reset instructions have been prepared.', ...(process.env.NODE_ENV !== 'production' ? { demoToken: rawToken } : {}) }); }

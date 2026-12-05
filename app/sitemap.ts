import type { MetadataRoute } from 'next';
import { prisma } from '@/lib/prisma';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXTAUTH_URL ?? 'http://localhost:3000';
  const products = await prisma.product.findMany({ select: { slug: true, updatedAt: true } }).catch(() => []);
  return [{ url: base, lastModified: new Date(), changeFrequency: 'monthly', priority: 1 }, { url: `${base}/shop`, changeFrequency: 'weekly', priority: .8 }, ...products.map((product) => ({ url: `${base}/products/${product.slug}`, lastModified: product.updatedAt, changeFrequency: 'weekly' as const, priority: .7 }))];
}

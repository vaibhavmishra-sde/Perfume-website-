import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { fragrances } from '../lib/fragrances';
import { seedCatalog } from './catalog-seed';

const prisma = new PrismaClient();

async function main() {
  for (const fragrance of fragrances) {
    await prisma.fragrance.upsert({
      where: { slug: fragrance.slug },
      update: { name: fragrance.name, tagline: fragrance.tagline, description: fragrance.description, topNotes: fragrance.top, heartNotes: fragrance.heart, baseNotes: fragrance.base, palette: fragrance.palette, price: fragrance.price, stock: fragrance.stock, bottle: fragrance.bottle, background: fragrance.background, particles: fragrance.particles },
      create: { slug: fragrance.slug, name: fragrance.name, tagline: fragrance.tagline, description: fragrance.description, topNotes: fragrance.top, heartNotes: fragrance.heart, baseNotes: fragrance.base, palette: fragrance.palette, price: fragrance.price, stock: fragrance.stock, bottle: fragrance.bottle, background: fragrance.background, particles: fragrance.particles }
    });
  }
  await seedCatalog(prisma);
}

main().finally(() => prisma.$disconnect());

import { z } from 'zod';
import { prisma } from '@/lib/prisma';

export const checkoutSchema = z.object({
  items: z.array(z.object({ fragranceId: z.string().cuid(), quantity: z.number().int().min(1).max(20) })).min(1).max(20),
  couponCode: z.string().trim().max(40).optional(),
  paymentMethod: z.enum(['RAZORPAY', 'COD']).default('RAZORPAY'),
});

export async function calculateCheckout(input: z.infer<typeof checkoutSchema>) {
  const ids = input.items.map((item) => item.fragranceId);
  const fragrances = await prisma.fragrance.findMany({ where: { id: { in: ids } } });
  if (fragrances.length !== new Set(ids).size) throw new Error('One or more fragrances were not found.');
  const byId = new Map(fragrances.map((fragrance) => [fragrance.id, fragrance]));
  let subtotal = 0;
  for (const item of input.items) {
    const fragrance = byId.get(item.fragranceId);
    if (!fragrance || fragrance.stock < item.quantity) throw new Error(`${fragrance?.name ?? 'Item'} is out of stock.`);
    subtotal += Number(fragrance.price) * item.quantity;
  }
  let discount = 0;
  let couponId: string | undefined;
  if (input.couponCode) {
    const coupon = await prisma.coupon.findUnique({ where: { code: input.couponCode.toUpperCase() } });
    const now = new Date();
    if (!coupon || !coupon.active || coupon.startsAt > now || coupon.expiresAt < now || (coupon.maxUses !== null && coupon.usedCount >= coupon.maxUses)) throw new Error('This coupon is not valid.');
    discount = Math.round(subtotal * coupon.discountPercent) / 100;
    couponId = coupon.id;
  }
  return { byId, subtotal, discount, total: Math.max(0, subtotal - discount), couponId };
}

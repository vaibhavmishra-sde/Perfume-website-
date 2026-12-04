import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function GET(_request: Request, context: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return new Response('Authentication required.', { status: 401 });
  const order = await prisma.order.findFirst({ where: { id: context.params.id, userId: session.user.id }, include: { items: { include: { fragrance: true } }, user: { select: { name: true, email: true } } } });
  if (!order) return new Response('Order not found.', { status: 404 });
  const rows = order.items.map((item) => `<tr><td>${item.fragrance.name}</td><td>${item.quantity}</td><td>₹${Number(item.unitPrice).toFixed(2)}</td></tr>`).join('');
  const html = `<!doctype html><html><head><meta charset="utf-8"><title>MAISON AURA invoice ${order.id}</title><style>body{font-family:Georgia,serif;padding:48px;color:#241b18}table{width:100%;border-collapse:collapse;margin-top:32px}td{border-bottom:1px solid #ddd;padding:12px;text-align:left}</style></head><body><h1>MAISON AURA</h1><p>Invoice ${order.id}</p><p>${order.user.name ?? order.user.email}<br>${order.createdAt.toLocaleDateString()}</p><table><tr><th>Fragrance</th><th>Qty</th><th>Price</th></tr>${rows}</table><h2>Total: ₹${Number(order.total).toFixed(2)}</h2></body></html>`;
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Content-Disposition': `attachment; filename="maison-aura-${order.id}.html"` } });
}

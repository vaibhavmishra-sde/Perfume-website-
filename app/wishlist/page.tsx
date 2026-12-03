import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export default async function WishlistPage() { const session = await getServerSession(authOptions); if (!session?.user?.id) redirect('/account'); const items = await prisma.wishlistItem.findMany({ where: { userId: session.user.id }, include: { fragrance: true }, orderBy: { createdAt: 'desc' } }); return <main className="account-page"><a className="wordmark" href="/">MAISON <i>AURA</i></a><div className="account-panel"><p className="eyebrow">Private collection</p><h1>Your wishlist.</h1>{items.length === 0 ? <p>Your wishlist is waiting for its first discovery.</p> : <div className="wishlist-list">{items.map((item) => <article key={item.id}><img src={item.fragrance.bottle} alt="" /><div><h2>{item.fragrance.name}</h2><p>{item.fragrance.tagline}</p></div></article>)}</div>}</div></main>; }
